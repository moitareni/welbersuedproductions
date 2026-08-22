import React, { useEffect, useRef } from 'react';
import { useAudio } from '../../context/AudioContext';
import { TRACKS } from '../../data/tracks';
import { CDPlayer3D } from './CDPlayer3D';
import { RecordingBadge } from '../about/RecordingBadge';
import { LogoSpotify } from '../icons/LogoSpotify';
import gsap from 'gsap';

export const PortfolioSection: React.FC = () => {
  const { currentTrack, isPlaying, togglePlay, nextTrack, playTrack } = useAudio();
  const backgroundSunRef = useRef<HTMLImageElement>(null);

  // Background Sun rotation logic
  useEffect(() => {
    if (!backgroundSunRef.current) return;

    if (isPlaying) {
      // Rotating backwards (counter-clockwise) infinitely when playing
      gsap.to(backgroundSunRef.current, {
        rotation: '-=360',
        duration: 20,
        ease: 'none',
        repeat: -1,
        overwrite: 'auto'
      });
    } else {
      // Slow down to a stop when paused
      gsap.to(backgroundSunRef.current, {
        rotation: '-=30',
        duration: 2,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  }, [isPlaying]);

  return (
    <section
      id="portfolio"
      className="relative w-full min-h-screen flex flex-col justify-center bg-onyx overflow-hidden py-24 md:py-28"
    >
      {/* Subtle Ambient Red Glow in Background Center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-red/15 blur-[220px] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Background Sun Graphic Element with mix-blend-mode multiply */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none z-0 opacity-5">
        <img
          ref={backgroundSunRef}
          src="/assets/SUN-GRAPHIC-ELEMENT.svg"
          alt=""
          aria-hidden="true"
          className="w-[110vw] md:w-[75vw] max-w-200 select-none mix-blend-multiply"
          style={{
            mixBlendMode: 'multiply',
            filter: 'brightness(0.6) sepia(1) hue-rotate(-50deg) saturate(12)'
          }}
        />
      </div>

      {/* Background Dotted Graphic Pattern - Positioned at bottom fitting the screen naturally */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <img
          src="/assets/DOT-VECTOR-PORTFOLIO-SECTION.svg"
          alt=""
          aria-hidden="true"
          className="w-[88%] h-auto object-cover object-bottom opacity-90 select-none"
        />
      </div>

      {/* Main Container - Full-width 12-Column Grid matching other sections */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 flex flex-col justify-center">

        {/* Top Header Row (12 columns) */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 w-full mb-6 lg:mb-8 items-end">
          {/* Mobile Header (Left-aligned) */}
          <div className="col-span-12 lg:hidden flex flex-col items-start space-y-3">
            <RecordingBadge text="SÓ OS SELECIONADOS" variant="minimal" />
            <h2 className="font-brand-title text-3xl sm:text-4xl text-platinum leading-[0.95] text-left uppercase">
              DÁ PLAY NOS MEUS<br />TRABALHOS!
            </h2>
          </div>

          {/* Desktop Header: Col-span-12 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8 flex flex-col items-end text-right */}
          <div className="hidden lg:flex col-span-12 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8 flex flex-col items-end text-right space-y-3">
            <RecordingBadge text="SÓ OS SELECIONADOS" variant="minimal" />
            <h2 className="font-brand-title text-4xl xl:text-5xl text-platinum leading-[0.9] text-right uppercase">
              DÁ PLAY NOS MEUS<br />TRABALHOS!
            </h2>
          </div>
        </div>

        {/* Content Row (12 columns) - Unified Vertical Center Alignment across left, center, and right */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 w-full items-center">

          {/* Left Column (cols 1-4): Track Info, Buttons, List - aligned to first column with text-left */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-4 flex flex-col items-start text-left order-1 lg:order-1 relative z-20">
            {/* Title Container: Bottom-anchored with fixed height so title grows UPWARDS when multi-line without shifting buttons */}
            <div className="h-[140px] sm:h-[150px] lg:h-[160px] xl:h-[170px] flex flex-col justify-end mb-5 lg:mb-6 w-full">
              {currentTrack.artist && (
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-platinum/50 font-normal mb-1.5 block">
                  {currentTrack.artist}
                </span>
              )}
              <h3 className="font-brand-title text-3xl sm:text-4xl lg:text-[40px] xl:text-5xl text-brand-red leading-[0.9] uppercase text-left">
                {currentTrack.title}
              </h3>
            </div>

            {/* Buttons - Fixed vertical position */}
            <div className="flex flex-wrap items-center gap-3 mb-6 lg:mb-8">
              <button
                onClick={togglePlay}
                className="inline-flex items-center gap-2 bg-platinum text-onyx px-5 py-2 hover:bg-brand-red hover:text-platinum transition-colors duration-300 rounded-[2px]"
              >
                {isPlaying ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
                <span className="text-[11px] font-bold tracking-[0.1em]">
                  {isPlaying ? 'PAUSE' : 'PLAY'}
                </span>
              </button>

              {/* Mobile next track button */}
              <button
                onClick={nextTrack}
                className="lg:hidden inline-flex items-center gap-2 bg-platinum text-onyx px-5 py-2 hover:bg-brand-red hover:text-platinum transition-colors duration-300 rounded-[2px]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                </svg>
                <span className="text-[11px] font-bold tracking-widest">PRÓXIMA MÚSICA</span>
              </button>

              <a
                href={currentTrack.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-platinum/30 text-platinum px-4 py-2 hover:bg-white/10 transition-colors duration-300 rounded-xs"
              >
                <LogoSpotify className="size-4.5 shrink-0" />
                <span className="text-[11px] font-bold tracking-widest">SPOTIFY</span>
              </a>
            </div>

            {/* Track List - Fixed vertical position */}
            <div className="flex flex-col gap-2.5 sm:gap-3 w-full">
              {TRACKS.map((track, idx) => {
                const isActive = track.id === currentTrack.id;
                return (
                  <button
                    key={track.id}
                    onClick={() => {
                      if (isActive) togglePlay();
                      else playTrack(idx);
                    }}
                    className={`flex items-center gap-3 text-left transition-colors duration-300 ${isActive ? 'text-platinum font-semibold' : 'text-platinum/40 hover:text-platinum/70'
                      }`}
                  >
                    <img
                      src="/assets/SUN-GRAPHIC-ELEMENT.svg"
                      alt=""
                      className={`w-3 h-3 transition-opacity duration-300 shrink-0 ${isActive ? 'opacity-100' : 'opacity-40'
                        }`}
                    />
                    <span className="text-[10px] uppercase tracking-[0.1em]">{track.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Column (cols 5-9): 3D Player - centered vertically */}
          <div className="col-span-12 lg:col-span-5 xl:col-span-5 h-[360px] sm:h-[450px] lg:h-[480px] flex items-center justify-center order-2 lg:order-2 relative z-10 -mx-6 lg:mx-0">
            <CDPlayer3D />
          </div>

          {/* Right Column (cols 10-12): Services Hollow Text - aligned to center vertical line */}
          <div className="col-span-12 lg:col-span-3 xl:col-span-3 lg:col-start-10 xl:col-start-10 flex flex-col items-end justify-center text-right order-3 lg:order-3 relative z-20 mt-6 lg:mt-0">
            <div className="flex flex-col items-end text-right gap-2 sm:gap-3 select-none">
              <span className="font-brand-title text-3xl sm:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl uppercase tracking-wider text-transparent stroke-text opacity-40 text-right">
                MIXAGEM
              </span>
              <span className="font-brand-title text-3xl sm:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl uppercase tracking-wider text-transparent stroke-text opacity-40 text-right">
                GRAVAÇÃO
              </span>
              <span className="font-brand-title text-3xl sm:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl uppercase tracking-wider text-transparent stroke-text opacity-40 text-right">
                MASTERIZAÇÃO
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Required style for hollow stroke text */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(240, 237, 238, 1);
          color: transparent;
        }
      `}</style>
    </section>
  );
};
