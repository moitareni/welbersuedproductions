import React from 'react';
import { FaqItem as FaqItemData } from '../../types';

/**
 * Divide a resposta em palavras (inline-block) para o reveal com stagger/blur.
 * Os espaços ficam como nós de texto entre os spans para a quebra de linha continuar natural.
 */
const AnswerWords = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, i, arr) => (
      <React.Fragment key={i}>
        <span className="faq-word inline-block">{word}</span>
        {i < arr.length - 1 && ' '}
      </React.Fragment>
    ))}
  </>
);

interface FaqRowProps {
  item: FaqItemData;
  index: number;
  isOpen: boolean;
  onToggle: (index: number) => void;
  onKeyNav: (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => void;
}

/**
 * Linha do acordeão. IMPORTANTE (contrato com FaqSection):
 * - Propriedades animadas pelo GSAP (height, opacity/visibility, transform, filter) vivem em elementos
 *   que NÃO recebem classes utilitárias de transform/opacity do Tailwind — evita conflito entre o
 *   `translate/scale` individual do Tailwind v4 e o `transform` do GSAP.
 * - Cores/bordas reagem a `isOpen` via className (React) e nunca tocam nos estilos inline do GSAP.
 */
export const FaqRow: React.FC<FaqRowProps> = ({ item, index, isOpen, onToggle, onKeyNav }) => {
  const triggerId = `faq-trigger-${item.id}`;
  const panelId = `faq-panel-${item.id}`;
  const number = String(index + 1).padStart(2, '0');

  // Spotlight que acompanha o mouse (apenas ponteiro "mouse"; sem re-render do React)
  const handlePointerMove = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <li
      className="faq-item group/item relative rounded-[16px] sm:rounded-[20px]"
      data-open={isOpen}
      onPointerMove={handlePointerMove}
    >
      {/* Superfície de vidro (entra com GSAP quando aberto) */}
      <div
        className="faq-bg glass-track-card absolute -inset-px rounded-[16px] sm:rounded-[20px] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-brand-red/60 to-transparent" />
      </div>

      {/* Spotlight vermelho sutil que segue o cursor (CSS puro, ver .faq-spot) */}
      <div
        className="faq-spot absolute inset-0 rounded-[16px] sm:rounded-[20px] pointer-events-none opacity-0 group-hover/item:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      />

      <h3 className="relative z-10">
        <button
          id={triggerId}
          type="button"
          data-faq-trigger
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(index)}
          onKeyDown={(e) => onKeyNav(e, index)}
          className="group/btn w-full flex items-center gap-4 md:gap-6 px-5 md:px-7 py-5 md:py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-[16px] sm:rounded-[20px]"
        >
          {/* Índice + LED REC (o LED acende na pergunta aberta, como um canal gravando) */}
          <span className="relative shrink-0 w-10 flex items-center">
            <span className="faq-led absolute left-0 top-1/2 -mt-1 inline-flex" aria-hidden="true">
              <span className="rec-led" />
            </span>
            <span
              className={`pl-[18px] text-[11px] font-light tracking-[0.2em] transition-colors duration-500 ${
                isOpen ? 'text-brand-red' : 'text-platinum/40 group-hover/btn:text-platinum/70'
              }`}
            >
              {number}
            </span>
          </span>

          {/* Pergunta */}
          <span
            className={`min-w-0 text-[12px] sm:text-[13px] md:text-[14px] font-normal uppercase tracking-[0.1em] md:tracking-[0.12em] leading-snug transition-colors duration-500 ${
              isOpen ? 'text-white' : 'text-platinum/80 group-hover/btn:text-white'
            }`}
          >
            {item.question}
          </span>

          {/* Linha vermelha de conexão — expande para a esquerda ao abrir */}
          <span
            className="faq-line hidden md:block grow h-px min-w-8 origin-right bg-brand-red pointer-events-none"
            aria-hidden="true"
          />

          {/* Ícone + → − com o mesmo "wipe" circular dos botões do site */}
          <span
            className={`relative shrink-0 ml-auto md:ml-0 w-8 h-8 md:w-9 md:h-9 rounded-full border overflow-hidden flex items-center justify-center transition-colors duration-500 ${
              isOpen ? 'border-white text-white' : 'border-white/30 text-platinum group-hover/btn:border-white'
            }`}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-0 group-hover/btn:scale-100 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" />
            <span className="relative z-10 block w-3 h-3 transition-colors duration-500 group-hover/btn:text-onyx">
              <span className="absolute inset-x-0 top-1/2 -mt-px h-px bg-current" />
              <span className="faq-icon-v absolute inset-y-0 left-1/2 -ml-px w-px bg-current" />
            </span>
          </span>
        </button>
      </h3>

      {/* Painel — altura animada pelo GSAP (0 ⇄ auto) */}
      <div id={panelId} role="region" aria-labelledby={triggerId} className="faq-panel relative z-10">
        <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 md:gap-x-6 px-5 md:px-7 pb-6 md:pb-8">
          <span aria-hidden="true" />
          <div className="md:border-l-2 md:border-brand-red md:pl-4 md:pr-6">
            <p className="text-[11px] sm:text-xs md:text-[13px] font-normal uppercase tracking-[0.08em] md:tracking-[0.1em] leading-[1.8] text-platinum/75">
              <AnswerWords text={item.answer} />
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};
