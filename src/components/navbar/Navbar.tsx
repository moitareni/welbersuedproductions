import React, { useState, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../utils/gsapSetup';
import { AnimatedOutlineButton } from '../ui/AnimatedOutlineButton';

interface NavbarProps {
  onOpenContact?: () => void;
}

const MenuAnimatedText = ({ text }: { text: string }) => {
  return (
    <>
      {text.split(' ').map((word, wIdx, arr) => (
        <React.Fragment key={wIdx}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, cIdx) => (
              <span 
                key={cIdx} 
                className="inline-block menu-char will-change-transform opacity-0" 
                style={{ 
                  filter: 'blur(4px)', 
                  transform: 'translateY(15px)' 
                }}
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
};

const NAV_ITEMS = [
  { label: 'HOME', target: 'hero' },
  { label: 'SOBRE', target: 'about' },
  { label: 'PORTFÓLIO', target: 'portfolio' },
  { label: 'TESTEMUNHOS', mobileLabel: 'CLIENTES', target: 'testimonials' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 40,
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });
    });
    return () => ctx.revert();
  }, []);

  // Bloqueia o scroll do body quando o menu mobile está aberto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const menuNavRef = useRef<HTMLElement>(null);

  // Animação GSAP dos links do menu mobile
  useEffect(() => {
    if (!menuNavRef.current) return;
    
    const chars = menuNavRef.current.querySelectorAll('.menu-char');
    
    if (isMenuOpen) {
      gsap.to(chars, {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.8,
        stagger: { amount: 0.4, from: 'random' },
        ease: 'power3.out',
      });
    } else {
      gsap.to(chars, {
        y: 15,
        opacity: 0,
        filter: 'blur(4px)',
        duration: 0.4,
        stagger: { amount: 0.2, from: 'random' },
        ease: 'power2.in',
      });
    }
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    import('../../utils/gsapSetup').then(({ scrollToTarget }) => {
      scrollToTarget(id);
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-60 transition-all duration-300 ${
          scrolled || isMenuOpen ? 'py-3' : 'py-5'
        }`}
      >
        {/* Background layer separated to prevent backdrop-blur transition glitches when height changes */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 bg-onyx/80 backdrop-blur-md ${
            scrolled || isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between px-6 md:px-12 lg:px-16 w-full">
          {/* Left: Logo */}
          <div className="shrink-0 flex items-center w-30 md:w-37.5">
            <button
              onClick={() => scrollToSection('hero')}
              className="outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-sm transition-transform hover:scale-105"
              aria-label="Voltar para o topo"
            >
              <img
                id="header-logo"
                src="/assets/LOGO/LOGO.svg"
                alt="Welber Sued"
                className="w-24 sm:w-28 md:w-32 h-auto opacity-0 cursor-pointer" // opacity-0 initially for the scroll transition
              />
            </button>
          </div>

          {/* Right side container: Nav Items + CTA + Hamburger */}
          <div className="flex grow items-center justify-end">
            {/* Nav Items (will animate via GSAP translation from center to static right) */}
            <nav id="header-nav" className="hidden lg:flex items-center gap-6 md:gap-10 mr-8">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.target}
                  onClick={() => scrollToSection(item.target)}
                  className="group relative text-[11px] uppercase tracking-[0.25em] text-platinum/70 hover:text-white transition-colors font-normal whitespace-nowrap pb-1"
                >
                  {item.label}
                  {/* Linha tracejada animada */}
                  <span className="absolute left-0 bottom-0 w-full border-b border-dashed border-current opacity-70 origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-hover:origin-left" />
                </button>
              ))}
            </nav>

            {/* Right: Contact CTA (Desktop Only) */}
            <div id="header-cta" className="hidden md:flex shrink-0 justify-end relative z-20">
              <AnimatedOutlineButton
                href="https://wa.me/558882288063?text=Ol%C3%A1%20Welber%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20meu%20projeto..."
                className="text-[11px] uppercase tracking-[0.25em] font-normal px-6 py-2.5 rounded-full"
              >
                <img
                  src="/assets/DOTTED-GRAPHIC-ELEMENT.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-4 h-auto brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-500"
                />
                <span>FALE COMIGO</span>
              </AnimatedOutlineButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              className="lg:hidden flex flex-col justify-center items-end w-10 h-10 gap-1.5 z-70 relative group"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span
                className={`block h-[2px] bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                  isMenuOpen ? 'w-6 translate-y-[7px] rotate-45' : 'w-7 group-hover:w-6'
                }`}
              />
              <span
                className={`block h-[2px] bg-white transition-all duration-300 ${
                  isMenuOpen ? 'w-6 opacity-0 scale-x-0' : 'w-5 group-hover:w-6 opacity-100 scale-x-100'
                }`}
              />
              <span
                className={`block h-[2px] bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                  isMenuOpen ? 'w-6 translate-y-[-7px] -rotate-45' : 'w-6'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-onyx z-55 flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          clipPath: isMenuOpen
            ? 'circle(150% at calc(100% - 2.5rem) 2.5rem)'
            : 'circle(0% at calc(100% - 2.5rem) 2.5rem)',
        }}
      >
        <div className="absolute inset-0 noise opacity-40 pointer-events-none" />

        <nav ref={menuNavRef} className="flex flex-col items-center justify-center gap-8 relative z-10 w-full px-6">
          {NAV_ITEMS.map((item) => (
            <div key={item.target}>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setTimeout(() => scrollToSection(item.target), 400);
                }}
                className="block font-brand-title text-heading-xl uppercase tracking-widest text-platinum hover:text-brand-red transition-colors duration-300"
              >
                <MenuAnimatedText text={item.mobileLabel || item.label} />
              </button>
            </div>
          ))}

          <div className="overflow-hidden mt-8 w-full max-w-65">
            <a
              href="https://wa.me/558882288063?text=Ol%C3%A1%20Welber%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20meu%20projeto..."
              onClick={() => setIsMenuOpen(false)}
              className={`group relative overflow-hidden flex items-center justify-center gap-3 px-6 py-4 rounded-[4px] bg-transparent border border-white transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] w-full ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}
              style={{ transitionDelay: isMenuOpen ? `${150 + NAV_ITEMS.length * 80}ms` : '0ms' }}
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-100 group-hover:scale-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>
              <div className="relative z-10 flex items-center justify-center gap-3 w-full h-full text-onyx group-hover:text-white transition-colors duration-500">
                <img
                  src="/assets/DOTTED-GRAPHIC-ELEMENT.svg"
                  alt=""
                  className="w-5 h-auto opacity-90 transition-all duration-500 group-hover:brightness-0 group-hover:invert"
                />
                <span className="text-[11px] uppercase tracking-[0.25em] font-bold mt-0.5">
                  ENTRAR EM CONTATO
                </span>
              </div>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};
