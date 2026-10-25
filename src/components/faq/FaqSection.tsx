import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollSmoother, ScrollTrigger } from '../../utils/gsapSetup';
import { RecordingBadge } from '../about/RecordingBadge';
import { FaqRow } from './FaqItem';
import { FAQ_ITEMS } from '../../data/faq';

/* -------------------------------------------------------------------------- */
/*  Helpers de animação (module-level: sem estado do React envolvido)         */
/* -------------------------------------------------------------------------- */

/** Folga abaixo da navbar fixa (py-3 + logo) usada para decidir se o item ficou "escondido". */
const NAV_SAFE_TOP = 96;

/**
 * Nenhuma outra seção do site (Hero, About, Portfolio, Testimonials) condiciona suas animações ao
 * `prefers-reduced-motion`. Quando o Windows está com "Efeitos de animação" desligado, o Chrome reporta
 * `reduce` e, se respeitássemos aqui, todas as durações virariam 0 (acordeão instantâneo, sem orquestração).
 * Para manter a experiência consistente com o resto do site, o FAQ sempre anima.
 */
const prefersReducedMotion = () => false;

/** Mesmo padrão de reveal por caractere usado em AboutSection/TestimonialsSection. */
const AnimatedWords = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, wIdx, arr) => (
      <React.Fragment key={wIdx}>
        <span className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span
              key={cIdx}
              className="inline-block split-char will-change-transform opacity-0"
              style={{ filter: 'blur(4px)', transform: 'translateY(15px)' }}
            >
              {char}
            </span>
          ))}
        </span>
        {wIdx < arr.length - 1 && <span className="inline-block" style={{ width: '0.25em' }}>&nbsp;</span>}
      </React.Fragment>
    ))}
  </>
);

interface ItemParts {
  bg: Element | null;
  panel: HTMLElement | null;
  line: Element | null;
  iconV: Element | null;
  led: Element | null;
  words: Element[];
}

const getParts = (item: HTMLElement): ItemParts => ({
  bg: item.querySelector('.faq-bg'),
  panel: item.querySelector<HTMLElement>('.faq-panel'),
  line: item.querySelector('.faq-line'),
  iconV: item.querySelector('.faq-icon-v'),
  led: item.querySelector('.faq-led'),
  words: Array.from(item.querySelectorAll('.faq-word')),
});

const killItemTweens = (item: HTMLElement) => {
  const p = getParts(item);
  gsap.killTweensOf([p.bg, p.panel, p.line, p.iconV, p.led, ...p.words].filter(Boolean));
};

/** Painel está visível/ocupando espaço (aberto ou ainda em transição de fechamento)? */
const isItemExpanded = (item: HTMLElement) => {
  const panel = item.querySelector<HTMLElement>('.faq-panel');
  return !!panel && parseFloat(String(gsap.getProperty(panel, 'height'))) > 0.5;
};

/** Aplica o estado final instantaneamente (usado no setup inicial). */
const setItemInstant = (item: HTMLElement, open: boolean) => {
  const p = getParts(item);
  gsap.set(p.bg, { autoAlpha: open ? 1 : 0 });
  gsap.set(p.panel, { height: open ? 'auto' : 0, autoAlpha: open ? 1 : 0 });
  gsap.set(p.line, { scaleX: open ? 1 : 0, autoAlpha: open ? 1 : 0, transformOrigin: 'right center' });
  gsap.set(p.iconV, { scaleY: open ? 0 : 1, rotation: open ? 90 : 0 });
  gsap.set(p.led, { autoAlpha: open ? 1 : 0 });
  gsap.set(p.words, { opacity: open ? 1 : 0, y: 0, filter: 'none' });
};

/** Adiciona à timeline as animações de abrir/fechar de UM item. */
const addItemTween = (tl: gsap.core.Timeline, item: HTMLElement, open: boolean, reduce: boolean) => {
  const p = getParts(item);
  const d = (v: number) => (reduce ? 0 : v);

  if (open) {
    tl.to(p.bg, { autoAlpha: 1, duration: d(0.5), ease: 'power2.out' }, 0)
      .to(p.panel, { autoAlpha: 1, duration: d(0.35), ease: 'power2.out' }, 0)
      .to(p.panel, { height: 'auto', duration: d(0.75), ease: 'power3.inOut' }, 0)
      .fromTo(
        p.line,
        { scaleX: 0, autoAlpha: 1, transformOrigin: 'right center' },
        { scaleX: 1, autoAlpha: 1, duration: d(0.75), ease: 'power3.out' },
        0
      )
      .to(p.iconV, { scaleY: 0, rotation: 90, duration: d(0.5), ease: 'power3.inOut' }, 0)
      .to(p.led, { autoAlpha: 1, duration: d(0.2), ease: 'none' }, d(0.1))
      .fromTo(
        p.words,
        { y: 14, opacity: 0, filter: 'blur(4px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: d(0.7),
          stagger: reduce ? 0 : { amount: 0.45 },
          ease: 'power3.out',
          clearProps: 'filter',
        },
        d(0.25)
      );
  } else {
    tl.to(
      p.words,
      { opacity: 0, y: -6, duration: d(0.25), ease: 'power2.in', stagger: reduce ? 0 : { amount: 0.1 } },
      0
    )
      .to(p.panel, { height: 0, duration: d(0.6), ease: 'power3.inOut' }, d(0.05))
      .to(p.panel, { autoAlpha: 0, duration: d(0.3), ease: 'power2.in' }, d(0.3))
      .to(p.bg, { autoAlpha: 0, duration: d(0.45), ease: 'power2.inOut' }, 0)
      .to(p.line, { scaleX: 0, autoAlpha: 0, transformOrigin: 'right center', duration: d(0.45), ease: 'power3.in' }, 0)
      .to(p.iconV, { scaleY: 1, rotation: 0, duration: d(0.5), ease: 'power3.inOut' }, 0)
      .to(p.led, { autoAlpha: 0, duration: d(0.15), ease: 'none' }, 0);
  }
};

/**
 * Se, depois de abrir/fechar, o item ficou cortado (embaixo da viewport ou atrás da navbar),
 * leva-o suavemente para uma posição confortável usando o ScrollSmoother.
 */
const ensureItemVisible = (item: HTMLElement, reduce: boolean) => {
  const rect = item.getBoundingClientRect();
  const hidden = rect.top < NAV_SAFE_TOP || rect.bottom > window.innerHeight - 24;
  if (!hidden) return;

  const smoother = ScrollSmoother.get();
  if (smoother) {
    smoother.scrollTo(item, !reduce, 'top 18%');
  } else {
    item.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
};

/* -------------------------------------------------------------------------- */
/*  Componente                                                                */
/* -------------------------------------------------------------------------- */

interface FaqSectionProps {
  /** Só constrói os ScrollTriggers depois que o ScrollSmoother global existe (ver App.tsx). */
  isReady?: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ isReady = true }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // Pergunta aberta (null = todas fechadas). O ref é a fonte da verdade para o GSAP;
  // o state serve apenas para aria-expanded e para as cores controladas por className.
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const openRef = useRef<number | null>(0);

  const toggleTlRef = useRef<gsap.core.Timeline | null>(null);
  const afterRefreshRef = useRef<(() => void) | null>(null);

  /* ------------------------- Setup inicial + entrada ------------------------ */
  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list || !isReady) return;

    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.faq-item', list);

      // Estado inicial (respeita a pergunta que estiver aberta, ex.: após HMR)
      items.forEach((item, i) => setItemInstant(item, i === openRef.current));

      const chars = section.querySelectorAll('.faq-head .split-char');
      const fades = section.querySelectorAll('.faq-fade');

      if (reduce) {
        gsap.set(chars, { opacity: 1, y: 0, filter: 'none' });
        return;
      }

      // Entrada one-shot (sem pin, sem scrub): não altera a altura do documento.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      });

      tl.to(
        chars,
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1,
          stagger: { amount: 0.8, from: 'random' },
          ease: 'power3.out',
        },
        0
      )
        .from(fades, { y: 16, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out' }, 0.25)
        .from(
          items,
          { y: 36, opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out', clearProps: 'opacity,transform' },
          0.2
        );
    }, section);

    return () => ctx.revert();
  }, [isReady]);

  /* ------------------------------ Cleanup geral ----------------------------- */
  useEffect(() => {
    return () => {
      toggleTlRef.current?.kill();
      if (afterRefreshRef.current) {
        ScrollTrigger.removeEventListener('refresh', afterRefreshRef.current);
        afterRefreshRef.current = null;
      }
    };
  }, []);

  /* ----------------------------- Abrir / Fechar ----------------------------- */
  const handleToggle = useCallback((index: number) => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(list.querySelectorAll<HTMLElement>('.faq-item'));
    const next = openRef.current === index ? null : index;
    openRef.current = next;
    setOpenIndex(next);

    const reduce = prefersReducedMotion();

    // Interrompe qualquer transição em curso e recalcula tudo a partir do estado ATUAL da DOM,
    // para que cliques rápidos nunca deixem um painel pela metade.
    toggleTlRef.current?.kill();
    if (afterRefreshRef.current) {
      ScrollTrigger.removeEventListener('refresh', afterRefreshRef.current);
      afterRefreshRef.current = null;
    }
    items.forEach(killItemTweens);

    const tl = gsap.timeline({
      onComplete: () => {
        // A altura do documento mudou. O ResizeObserver interno do ScrollSmoother só atualiza o
        // próprio range de scroll; os demais ScrollTriggers (pin dos depoimentos, footer) precisam
        // de um refresh. `refresh(true)` é a variante "segura": faz debounce e espera o scroll parar.
        const focusItem = next !== null ? items[next] : null;
        if (focusItem) {
          const onRefresh = () => {
            ScrollTrigger.removeEventListener('refresh', onRefresh);
            afterRefreshRef.current = null;
            ensureItemVisible(focusItem, reduce);
          };
          afterRefreshRef.current = onRefresh;
          ScrollTrigger.addEventListener('refresh', onRefresh);
        }
        ScrollTrigger.refresh(true);
      },
    });

    items.forEach((item, i) => {
      if (i === next) {
        addItemTween(tl, item, true, reduce);
      } else if (isItemExpanded(item)) {
        addItemTween(tl, item, false, reduce);
      }
    });

    toggleTlRef.current = tl;
  }, []);

  /* ------------------- Navegação por teclado (padrão APG) ------------------- */
  const handleKeyNav = useCallback((event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const list = listRef.current;
    if (!list) return;

    const triggers = Array.from(list.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]'));
    let target: number | null = null;

    switch (event.key) {
      case 'ArrowDown':
        target = (index + 1) % triggers.length;
        break;
      case 'ArrowUp':
        target = (index - 1 + triggers.length) % triggers.length;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = triggers.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    triggers[target]?.focus();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="relative z-20 w-full bg-transparent font-geologica py-24 md:py-32 lg:py-40"
    >
      {/* Camada decorativa recortada (overflow-hidden só aqui; o <section> segue livre) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <img
          src="/assets/pontilhado-about.webp"
          alt=""
          className="w-full h-full object-cover select-none opacity-25"
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute -top-[10%] -right-[15%] w-[600px] md:w-[900px] h-[600px] md:h-[900px] rounded-full"
          style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.10) 0%, transparent 65%)' }}
        />
        <div
          className="absolute -bottom-[15%] -left-[20%] w-[600px] md:w-[800px] h-[600px] md:h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.07) 0%, transparent 65%)' }}
        />
      </div>

      {/* Main 12-Column Responsive Layout seguindo o padrão oficial do site */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8 items-start">
          {/* Coluna esquerda: badge de gravação e headline monumental */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5 flex flex-col items-start text-left lg:sticky lg:top-32">
            <div className="faq-fade mb-3">
              <RecordingBadge text="DÚVIDAS FREQUENTES" variant="minimal" />
            </div>

            <h2
              id="faq-heading"
              aria-label="Antes de apertar o REC."
              className="faq-head font-brand-title text-heading-xl leading-[1.05] tracking-tight uppercase flex flex-col items-start"
            >
              <span aria-hidden="true" className="block text-platinum">
                <AnimatedWords text="ANTES DE" />
              </span>
              <span aria-hidden="true" className="block text-platinum">
                <AnimatedWords text="APERTAR O" />
              </span>
              <span aria-hidden="true" className="block text-brand-red">
                <AnimatedWords text="REC." />
              </span>
            </h2>
          </div>

          {/* Coluna direita: acordeão ocupando as 7 colunas restantes */}
          <ul ref={listRef} className="col-span-4 md:col-span-8 lg:col-span-7 flex flex-col gap-3 md:gap-4 list-none m-0 p-0">
            {FAQ_ITEMS.map((item, index) => (
              <FaqRow
                key={item.id}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={handleToggle}
                onKeyNav={handleKeyNav}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
