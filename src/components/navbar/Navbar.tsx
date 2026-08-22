import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenContact?: () => void;
}

const NAV_ITEMS = [
  { label: 'HOME', target: 'hero' },
  { label: 'SOBRE', target: 'about' },
  { label: 'PORTFÓLIO', target: 'portfolio' },
  { label: 'SERVIÇOS', target: 'services' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'border-white/5 py-3'
          : 'border-transparent py-5'
      }`}
    >
      {/* Background layer separated to prevent backdrop-blur transition glitches when height changes */}
      <div 
        className={`absolute inset-0 transition-opacity duration-300 bg-onyx/80 backdrop-blur-md ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 px-6 md:px-12 lg:px-16 items-center">
        {/* Left: Nav Items (cols 1-8) */}
        <nav className="col-span-12 md:col-span-9 flex items-center gap-6 md:gap-10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              onClick={() => scrollToSection(item.target)}
              className="text-[11px] uppercase tracking-[0.25em] text-platinum/70 hover:text-white transition-colors font-normal"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Contact CTA (cols 9-12) */}
        <div className="col-span-12 md:col-span-3 flex md:justify-end">
          <button
            onClick={() => {
              if (onOpenContact) {
                onOpenContact();
              } else {
                scrollToSection('conclusion');
              }
            }}
            className="inline-flex items-center gap-2.5 bg-white text-onyx text-[11px] uppercase tracking-[0.25em] font-normal px-6 py-2.5 hover:bg-brand-red hover:text-white transition-colors duration-300"
          >
            <img
              src="/assets/DOTTED-GRAPHIC-ELEMENT.svg"
              alt=""
              aria-hidden="true"
              className="w-5 h-auto"
            />
            <span>ENTRAR EM CONTATO</span>
          </button>
        </div>
      </div>
    </header>
  );
};
