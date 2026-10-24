import React from 'react';
import { Testimonial } from '../../types';

export const PalhetaIcon: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5 text-brand-red',
}) => (
  <svg
    viewBox="0 0 1489.33 1361.66"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M1284.34,367.93c-160.33,0-290.3-129.97-290.3-290.3,0-26.89,3.67-52.92,10.51-77.63H484.63c6.84,24.71,10.51,50.74,10.51,77.63,0,160.33-129.97,290.3-290.3,290.3-79.95,0-152.34-32.32-204.84-84.6,2.3,39.72,13.73,80.04,35.82,118.3l476.98,826.16c103.06,178.5,360.7,178.5,463.76,0l476.98-826.16c22.12-38.31,33.5-78.67,35.78-118.45-52.51,52.37-124.97,84.75-204.99,84.75Z" />
  </svg>
);

export const RedDotsIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-3 text-brand-red',
}) => (
  <svg
    viewBox="0 0 26 15"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.1111 9C21.5156 9 20.2222 10.3431 20.2222 12C20.2222 13.6569 21.5156 15 23.1111 15C24.7066 15 26 13.6569 26 12C26 10.3431 24.7066 9 23.1111 9Z" />
    <path d="M23.1111 8.9713e-07C21.5156 9.66871e-07 20.2222 1.34315 20.2222 3C20.2222 4.65685 21.5156 6 23.1111 6C24.7066 6 26 4.65685 26 3C26 1.34315 24.7066 -1.26285e-07 23.1111 8.9713e-07Z" />
    <path d="M12.5185 1.36015e-06C10.923 1.42989e-06 9.62963 1.34315 9.62963 3C9.62963 4.65685 10.923 6 12.5185 6C14.114 6 15.4074 4.65685 15.4074 3C15.4074 1.34315 14.114 3.36731e-07 12.5185 1.36015e-06Z" />
    <path d="M2.88889 1.78107e-06C1.2934 1.85081e-06 -6.66701e-07 1.34315 -5.24537e-07 3C-3.82372e-07 4.65686 1.2934 6 2.88889 6C4.48438 6 5.77778 4.65686 5.77778 3C5.77778 1.34315 4.48438 7.57656e-07 2.88889 1.78107e-06Z" />
    <path d="M12.5185 9C10.923 9 9.62963 10.3431 9.62963 12C9.62963 13.6569 10.923 15 12.5185 15C14.114 15 15.4074 13.6569 15.4074 12C15.4074 10.3431 14.114 9 12.5185 9Z" />
    <path d="M2.88889 9C1.2934 9 1.05533e-07 10.3431 2.47698e-07 12C3.89862e-07 13.6569 1.2934 15 2.88889 15C4.48438 15 5.77778 13.6569 5.77778 12C5.77778 10.3431 4.48438 9 2.88889 9Z" />
  </svg>
);

interface GlassCardProps {
  testimonial: Testimonial;
  variant?: 'wide' | 'compact';
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  testimonial,
  variant = 'wide',
  className = '',
}) => {
  const isWide = variant === 'wide';

  // Spotlight vermelho que segue o cursor do mouse (idêntico ao FAQ, sem re-render)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`glass-card group/card rounded-[16px] sm:rounded-[20px] p-4 md:p-6 lg:p-7 relative overflow-hidden transition-all duration-500 flex flex-col justify-between hover:border-white/25 ${className}`}
    >
      {/* Spotlight vermelho sutil que acompanha o cursor (igual ao FAQ) */}
      <div
        className="faq-spot absolute inset-0 rounded-[16px] sm:rounded-[20px] pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 z-0"
        aria-hidden="true"
      />

      {/* Top subtle highlight line with transition to brand red glow on hover */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none transition-colors duration-500 group-hover/card:via-brand-red/50 z-10" />

      {/* Quote Block with Red Left Accent Line (Hidden on mobile) */}
      <div className="relative z-10">
        <div className="md:border-l-2 md:border-brand-red md:pl-3.5 lg:pl-4">
          <p
            className={`text-platinum font-bold md:font-normal uppercase tracking-wide leading-[1.38] text-[10px] sm:text-[11px] md:text-sm`}
          >
            {testimonial.quote}
          </p>
        </div>

        {/* 5 Palhetas (Guitar Picks) Rating - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-1 sm:gap-1.5 mt-3.5 mb-4 text-brand-red">
          {[...Array(testimonial.rating)].map((_, i) => (
            <PalhetaIcon
              key={i}
              className={isWide ? 'w-3.5 h-3.5 text-brand-red' : 'w-3 h-3 text-brand-red'}
            />
          ))}
        </div>
      </div>

      {/* Divider and Footer */}
      <div className="relative z-10">
        <div className="w-full h-px bg-white/[0.08] mt-4 md:mt-0 mb-3.5 sm:mb-4 transition-colors duration-500 group-hover/card:bg-white/[0.12]" />

        {/* Mobile Footer: Always matching the print layout */}
        <div className="flex md:hidden items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RedDotsIcon className="w-4 h-2.5 text-brand-red shrink-0" />
            <span className="font-normal text-platinum text-[10px] sm:text-[11px] uppercase tracking-wider leading-none">
              {testimonial.author}
            </span>
          </div>
          <div className="text-right flex flex-col justify-center">
            <span className="text-platinum/50 text-[9px] sm:text-[10px] font-light uppercase tracking-wider leading-tight">
              {testimonial.role}
            </span>
            {testimonial.band && (
              <span className="text-platinum/50 text-[9px] sm:text-[10px] font-light uppercase tracking-wider leading-tight">
                {testimonial.band}
              </span>
            )}
          </div>
        </div>

        {/* Desktop Footer: Keeps original behavior based on variant */}
        <div className="hidden md:block">
          {isWide ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <RedDotsIcon className="w-5 h-3 text-brand-red shrink-0" />
                <span className="font-normal text-platinum text-[11px] sm:text-[11.5px] uppercase tracking-wider">
                  {testimonial.author}
                </span>
              </div>
              <span className="text-platinum/50 text-[10.5px] sm:text-[11px] font-light uppercase tracking-wider shrink-0">
                {testimonial.role} {testimonial.band && `• ${testimonial.band}`}
              </span>
            </div>
          ) : (
            <div className="flex items-start gap-2.5">
              <RedDotsIcon className="w-5 h-3 text-brand-red shrink-0 mt-0.5" />
              <div>
                <span className="font-normal text-platinum text-[11px] sm:text-[11.5px] uppercase tracking-wider block leading-tight">
                  {testimonial.author}
                </span>
                <span className="text-platinum/50 text-[10px] sm:text-[10.5px] font-light uppercase tracking-wider block mt-1 leading-tight">
                  {testimonial.role} {testimonial.band && `• ${testimonial.band}`}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
