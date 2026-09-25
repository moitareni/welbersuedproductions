import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../utils/gsapSetup';

interface FooterProps {
  onOpenContact?: () => void;
}

const SplitText = ({ text }: { text: string }) => (
  <span className="inline-block">
    {text.split('').map((char, i) => (
      <span 
        key={i} 
        className="inline-block footer-split-char will-change-transform opacity-0" 
        style={{ minWidth: char === ' ' ? '0.25em' : 'auto' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))}
  </span>
);

export const Footer: React.FC<FooterProps> = () => {
  const footerRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !svgRef.current || !contentRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animação direta e suave dos itens das colunas (mesma usada no artista e serviços da track)
      const items = contentRef.current!.querySelectorAll('.footer-anim-item');
      
      gsap.fromTo(items, 
        {
          y: 10,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          }
        }
      );

      // Animação magnética/parallax no logo gigante
      gsap.fromTo(
        svgRef.current,
        {
          y: 50,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="conclusion"
      ref={footerRef}
      className="relative w-full bg-onyx-600 text-platinum overflow-hidden pt-16 pb-0 md:px-8 border-t border-white/5 min-h-[60vh] flex flex-col justify-between"
    >
      {/* Luz ambiente vermelha 1 (Inferior Centro) */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-200 h-75 glow-ambient-red rounded-full pointer-events-none opacity-50 mix-blend-screen blur-[80px]"
      ></div>
      
      {/* Luz ambiente vermelha 2 (Superior Esquerda) */}
      <div
        className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-125 h-125 glow-ambient-red rounded-full pointer-events-none opacity-30 mix-blend-screen blur-[100px]"
      ></div>

      <div className="relative z-10 w-full grow flex flex-col justify-between px-6 md:px-4 lg:px-8">
        
        {/* Top Content: Links Grid */}
        <div ref={contentRef} className="w-full grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-x-6 pt-4 mb-20 md:mb-32">
          
          {/* Explore */}
          <div className="flex flex-col gap-4 items-start text-left md:justify-self-start">
            <span className="footer-anim-item text-geologica-thin text-[10px] md:text-xs text-platinum/50 mb-1 tracking-[0.2em] uppercase opacity-0">Explore</span>
            <div className="flex flex-col gap-2 md:gap-3 items-start">
              {[
                { label: 'Home', target: 'hero' },
                { label: 'Sobre', target: 'about' },
                { label: 'Portfólio', target: 'portfolio' },
                { label: 'Testemunhos', target: 'testimonials' }
              ].map((item) => (
                <button
                  key={item.target}
                  onClick={() => {
                    import('../../utils/gsapSetup').then(({ scrollToTarget }) => {
                      scrollToTarget(item.target);
                    });
                  }}
                  className="footer-anim-item group relative text-[10px] md:text-xs text-geologica-thin uppercase tracking-[0.2em] hover:text-white transition-colors w-fit pb-1 text-left opacity-0"
                >
                  {item.label}
                  <span className="absolute left-0 bottom-0 w-full border-b border-dashed border-current opacity-50 origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-hover:origin-left" />
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-4 items-start text-left md:justify-self-center">
            <span className="footer-anim-item text-geologica-thin text-[10px] md:text-xs text-platinum/50 mb-1 tracking-[0.2em] uppercase opacity-0">Socials</span>
            <div className="flex flex-col gap-2 md:gap-3 items-start">
              {['Instagram', 'TikTok', 'Behance'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="footer-anim-item group relative text-[10px] md:text-xs text-geologica-thin uppercase tracking-[0.2em] hover:text-white transition-colors w-fit pb-1 opacity-0"
                >
                  {social}
                  <span className="absolute left-0 bottom-0 w-full border-b border-dashed border-current opacity-50 origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-hover:origin-left" />
                </a>
              ))}
            </div>
          </div>

          {/* Contato */}
          <div className="flex flex-col gap-4 items-start md:items-end text-left md:text-right col-span-2 md:col-span-1 mt-4 md:mt-0 md:justify-self-end">
            <span className="footer-anim-item text-geologica-thin text-[10px] md:text-xs text-platinum/50 mb-1 tracking-[0.2em] uppercase opacity-0">Contato</span>
            <div className="flex flex-col gap-2 md:gap-3 items-start md:items-end">
              <a
                href="mailto:welbersued@gmail.com"
                className="footer-anim-item group relative text-[10px] md:text-xs text-geologica-thin uppercase tracking-[0.2em] hover:text-white transition-colors w-fit pb-1 opacity-0"
              >
                welbersued@gmail.com
                <span className="absolute left-0 md:left-auto md:right-0 bottom-0 w-full border-b border-dashed border-current opacity-50 origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-hover:origin-left md:group-hover:origin-right" />
              </a>
              <a
                href="https://wa.me/5585992874444"
                target="_blank"
                rel="noreferrer"
                className="footer-anim-item group relative text-[10px] md:text-xs text-geologica-thin uppercase tracking-[0.2em] hover:text-white transition-colors w-fit pb-1 opacity-0"
              >
                (85) 99287-4444
                <span className="absolute left-0 md:left-auto md:right-0 bottom-0 w-full border-b border-dashed border-current opacity-50 origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-hover:origin-left md:group-hover:origin-right" />
              </a>
            </div>
          </div>

        </div>

        {/* Middle Content: Copyright and Terms (positioned right above the logo) */}
        <div className="w-full flex flex-row justify-between items-end gap-2 text-[10px] tracking-[0.2em] text-platinum/50 mb-4 md:mb-6 z-20 mix-blend-difference">
          <p className="uppercase leading-relaxed">
            {new Date().getFullYear()} WELBER SUED,<br />
            TODOS OS DIREITOS RESERVADOS
          </p>
          <div className="flex flex-col items-end gap-1 text-right">
            <a href="#" className="hover:text-white transition-colors uppercase leading-relaxed text-geologica-thin">
              DESENVOLVIDO POR<br className="md:hidden" /> ELEMENTARE
            </a>
          </div>
        </div>
      </div>
      
      {/* Big Logo Outline */}
      <div className="w-full flex justify-center items-end mt-auto relative mix-blend-difference px-2 md:px-4 pointer-events-none">
        <svg 
          ref={svgRef}
          viewBox="0 0 920 398" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <g fill="none" stroke="rgba(240, 237, 238, 0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke">
            <path d="M187.412 55.0782C202.621 55.0782 214.951 42.7485 214.951 27.5391C214.951 12.3297 202.621 0 187.412 0C172.202 0 159.873 12.3297 159.873 27.5391C159.873 42.7485 172.202 55.0782 187.412 55.0782Z" />
            <path d="M296.067 55.0782C311.276 55.0782 323.606 42.7485 323.606 27.5391C323.606 12.3297 311.276 0 296.067 0C280.857 0 268.528 12.3297 268.528 27.5391C268.528 42.7485 280.857 55.0782 296.067 55.0782Z" />
            <path d="M404.164 55.0782C419.374 55.0782 431.703 42.7485 431.703 27.5391C431.703 12.3297 419.374 0 404.164 0C388.955 0 376.625 12.3297 376.625 27.5391C376.625 42.7485 388.955 55.0782 404.164 55.0782Z" />
            <path d="M512.262 55.0782C527.471 55.0782 539.801 42.7485 539.801 27.5391C539.801 12.3297 527.471 0 512.262 0C497.052 0 484.723 12.3297 484.723 27.5391C484.723 42.7485 497.052 55.0782 512.262 55.0782Z" />
            <path d="M620.359 55.0782C635.569 55.0782 647.898 42.7485 647.898 27.5391C647.898 12.3297 635.569 0 620.359 0C605.15 0 592.82 12.3297 592.82 27.5391C592.82 42.7485 605.15 55.0782 620.359 55.0782Z" />
            <path d="M728.457 55.0782C743.666 55.0782 755.996 42.7485 755.996 27.5391C755.996 12.3297 743.666 0 728.457 0C713.247 0 700.917 12.3297 700.917 27.5391C700.917 42.7485 713.247 55.0782 728.457 55.0782Z" />
            <path d="M223.539 91.7971L192.413 203.721H122.347L111.769 153.739L101.037 203.721H30.8164L0 91.7971H64.0863L74.3556 145.305L85.8517 91.7971H138.742L150.084 145.305L160.353 91.7971H223.539Z" />
            <path d="M224.92 91.7971H353.556V126.903H288.397V133.801H348.957V160.937H288.397V168.297H354.019V203.712H224.928V91.7971H224.92Z" />
            <path d="M360.917 91.7971H424.394V155.883H474.067V203.721H360.917V91.7971Z" />
            <path d="M480.965 91.7971H588.136C614.045 91.7971 626.467 104.22 626.467 121.232V122.305C626.467 134.264 620.488 143.152 607.456 146.832C622.023 150.667 629.384 159.864 629.384 173.05V174.123C629.384 191.298 616.816 203.712 587.99 203.712H480.973V91.7971H480.965ZM564.372 129.211C564.372 125.839 562.072 123.694 558.701 123.694H543.979V134.736H558.701C562.072 134.736 564.372 132.591 564.372 129.219V129.211ZM566.207 166.316V166.007C566.207 162.635 563.908 160.49 560.228 160.49H543.979V171.832H560.228C563.908 171.832 566.207 169.687 566.207 166.316Z" />
            <path d="M635.819 91.7971H764.455V126.903H699.296V133.801H759.856V160.937H699.296V168.297H764.918V203.712H635.828V91.7971H635.819Z" />
            <path d="M771.816 91.7971H882.05C905.505 91.7971 918.537 104.674 918.537 126.139V127.521C918.537 143.006 911.639 154.047 898.916 158.946C909.494 162.318 914.556 170.906 914.556 184.546V191.907C914.556 197.424 916.701 201.259 919.772 203.103V203.712H853.85C852.623 201.876 851.242 198.959 851.242 193.743V184.238C851.242 179.485 848.788 177.031 844.499 177.031H841.436L841.59 176.722L835.001 177.031V203.712H771.833V91.7971H771.816ZM855.222 137.335V136.572C855.222 132.891 852.46 130.129 848.634 130.129H834.993V143.778H848.634C852.469 143.778 855.222 141.016 855.222 137.335Z" />
            <path d="M102.753 337.942C105.343 341.708 109.582 345.714 121.121 345.714C131.244 345.714 134.538 342.892 134.538 338.885V338.654C134.538 335.119 132.188 333.24 126.062 332.768L56.8369 328.53C21.2848 326.411 5.7394 309.691 5.7394 279.792V279.32C5.7394 241.409 30.9364 216.212 114.523 216.212C198.11 216.212 223.779 241.409 230.839 274.842H133.354C130.995 270.604 127.229 267.541 117.106 267.541C106.982 267.541 103.688 270.364 103.688 274.13V274.362C103.688 277.656 105.807 279.775 111.932 280.015L180.214 284.485C216.478 286.844 232.959 302.613 232.959 332.992V333.463C232.959 371.375 207.058 397.044 120.872 397.044C34.6855 397.044 10.681 372.327 4.32383 337.942H102.753Z" />
            <path d="M242.37 220.922H340.087V314.872C340.087 322.405 344.325 326.883 353.033 326.883C361.74 326.883 365.987 322.413 365.987 314.872V220.922H462.528V322.405C462.528 370.44 435.212 397.515 352.569 397.515C269.926 397.515 242.37 370.44 242.37 322.405V220.922Z" />
            <path d="M474.531 220.922H672.092V274.842H572.016V285.437H665.022V327.115H572.016V338.414H672.795V392.806H474.531V220.913V220.922Z" />
            <path d="M916.726 310.394C916.726 363.842 887.763 392.806 817.594 392.806H683.382V220.913H817.594C887.763 220.913 916.726 249.877 916.726 303.325V310.394ZM799.938 289.204H780.867V324.524H799.938C810.302 324.524 817.131 317.695 817.131 308.043V305.693C817.131 296.041 810.302 289.212 799.938 289.212V289.204Z" />
          </g>
        </svg>
      </div>
    </footer>
  );
};
