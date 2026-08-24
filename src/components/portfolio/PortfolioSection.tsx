import React, { useEffect, useRef, useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import { TRACKS } from '../../data/tracks';
import { CDPlayer3D } from './CDPlayer3D';
import { LogoSpotify } from '../icons/LogoSpotify';
import { RecordingBadge } from '../about/RecordingBadge';
import { AnimatedTrackInfo } from './AnimatedTrackInfo';
import gsap from 'gsap';

export const PortfolioSection: React.FC = () => {
  const { currentTrack, isPlaying, togglePlay, nextTrack, playTrack, currentTime, duration, seek } = useAudio();
  const backgroundSunRef = useRef<HTMLImageElement>(null);

  // Block interactions during 3D model transitions
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Real progress calculation
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Background Sun rotation logic
  useEffect(() => {
    if (!backgroundSunRef.current) return;

    if (isPlaying) {
      gsap.to(backgroundSunRef.current, {
        rotation: '-=360',
        duration: 20,
        ease: 'none',
        repeat: -1,
        overwrite: 'auto'
      });
    } else {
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
      className="relative w-full h-screen bg-onyx overflow-hidden font-geologica"
    >
      {/* Background Sun Graphic Element */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none z-0 opacity-5">
        <img
          ref={backgroundSunRef}
          src="/assets/SUN-GRAPHIC-ELEMENT.svg"
          alt=""
          aria-hidden="true"
          className="w-[110vw] md:w-[75vw] max-w-200 select-none opacity-40"
          style={{ willChange: 'transform' }}
        />
      </div>

      {/* Background Dotted Graphic Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <img
          src="/assets/pontilhado-portfolio.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain object-center select-none opacity-50"
        />
      </div>

      {/* 1. Identificação no canto superior esquerdo (grid aligned) */}
      <div className="absolute top-[90px] w-full px-6 md:px-12 lg:px-16 z-20 pointer-events-none">
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8">
          <div className="col-span-12 flex items-center">
            <RecordingBadge text="SÓ OS SELECIONADOS" variant="minimal" />
          </div>
        </div>
      </div>

      {/* 2. Bloco central superior (Animado) */}
      <div className="absolute top-[130px] md:top-[150px] left-1/2 -translate-x-1/2 flex flex-col items-center z-30 pointer-events-none px-4 w-full">
        <AnimatedTrackInfo track={currentTrack} />

        {/* Botões - Mobile Only */}
        <div className="flex md:hidden items-center gap-3 mt-6 pointer-events-auto">
          <button
            onClick={togglePlay}
            className="flex items-center justify-center bg-platinum text-onyx h-[28px] px-5 rounded-[2px] gap-2 transition-colors hover:bg-brand-red hover:text-platinum"
          >
            {isPlaying ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            )}
            <span className="text-[11px] font-bold uppercase tracking-wider font-geologica">Play</span>
          </button>
          <button
            onClick={() => { if (!isTransitioning) nextTrack(); }}
            className={`flex items-center justify-center bg-platinum text-onyx h-[28px] px-5 rounded-[2px] gap-2 transition-all duration-300 ${isTransitioning ? 'opacity-50' : 'opacity-100 hover:bg-brand-red hover:text-platinum'}`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" /></svg>
            <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider font-geologica">Próxima Música</span>
          </button>
          <a
            href={currentTrack.spotifyUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center border border-platinum/50 text-platinum h-[28px] px-5 rounded-[2px] gap-2 hover:bg-white/10 transition-colors"
          >
            <LogoSpotify className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider font-geologica">Spotify</span>
          </a>
        </div>
      </div>

      {/* 3. Elemento visual central (3D CD Player) */}
      <div className="absolute inset-0 hidden md:flex items-center justify-center z-10 pt-[120px] pointer-events-none">
        <div className="w-full max-w-[800px] h-[60vh] pointer-events-auto">
          <CDPlayer3D
            onTransitionStart={() => setIsTransitioning(true)}
            onTransitionEnd={() => setIsTransitioning(false)}
          />
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="absolute inset-x-0 bottom-0 pb-[40px] md:pb-[80px] z-20 pointer-events-none min-h-[220px] flex flex-col justify-end">
        {/* Container para as pontas esquerda e direita usando grid 12 */}
        <div className="w-full px-6 md:px-12 lg:px-16 flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-6 lg:gap-8 justify-end md:items-end pointer-events-none">

          {/* 4. Lista de faixas - Reduzida a largura para não invadir o player */}
          <div className="col-span-12 md:col-span-5 lg:col-span-4 flex flex-col gap-2 pointer-events-auto pb-1 w-full max-w-full md:max-w-[320px] xl:max-w-[360px]">
            {TRACKS.map((track, idx) => {
              const isActive = track.id === currentTrack.id;
              return (
                <button
                  key={track.id}
                  onClick={() => {
                    if (isTransitioning) return;
                    if (!isActive) playTrack(idx);
                  }}
                  className={`flex items-center w-full group transition-all duration-300 gap-3 md:gap-0 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}
                >
                  <img src="/assets/SUN-GRAPHIC-ELEMENT.svg" className={`w-3 h-3 md:hidden transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-30 group-hover:opacity-60'}`} alt="" />
                  <span
                    className={`text-[10px] uppercase tracking-wider whitespace-nowrap text-left font-geologica transition-colors duration-300 ${isActive ? 'text-platinum font-semibold' : 'text-platinum/40 group-hover:text-platinum/70'
                      }`}
                  >
                    {track.title}
                  </span>
                  <div
                    className={`hidden md:block flex-grow h-[1px] mx-4 transition-colors duration-300 ${isActive ? 'bg-brand-red' : 'bg-platinum/20 group-hover:bg-platinum/40'
                      }`}
                  />
                  <span
                    className={`hidden md:block text-[10px] font-geologica font-medium text-right shrink-0 transition-colors duration-300 ${isActive ? 'text-platinum' : 'text-platinum/40'
                      }`}
                  >
                    {idx + 1}.
                  </span>
                </button>
              );
            })}
          </div>

          {/* 6. Texto decorativo (Serviços Dinâmicos) */}
          <div className="flex col-span-12 lg:col-span-3 lg:col-start-10 flex-col items-start md:items-end pointer-events-none gap-2 md:gap-3 pb-1 w-full mt-2 md:mt-0">
            {currentTrack.services?.map((service, idx) => (
              <div key={idx} className="flex items-center justify-start md:justify-end w-full gap-4">
                <div className="h-[1px] bg-platinum/20 w-8 sm:w-16 md:hidden" />
                <span
                  className={`font-geologica font-black text-heading-lg uppercase tracking-wider text-transparent stroke-text leading-[0.85] whitespace-nowrap transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-20'}`}
                >
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Barra de reprodução e botões (Center Absolute para garantir centro perfeito) */}
        {/* A margem bottom-[80px] alinha a base (a barra) perfeitamente com a base da lista e do texto */}
        <div className="absolute bottom-[20px] md:bottom-[80px] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-auto w-full max-w-[480px] px-6 md:px-0">

          {/* Botões movidos para cá, em cima da barra */}
          <div className="hidden md:flex items-center gap-3 mb-6">
            {/* PLAY Button */}
            <button
              onClick={togglePlay}
              className="flex items-center justify-center bg-platinum text-onyx h-[28px] px-5 rounded-[2px] gap-2 transition-colors hover:bg-brand-red hover:text-platinum"
            >
              {isPlaying ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
              <span className="text-[11px] font-bold uppercase tracking-wider font-geologica">Play</span>
            </button>

            {/* NEXT Button */}
            <button
              onClick={() => {
                if (isTransitioning) return;
                nextTrack();
              }}
              className={`flex items-center justify-center bg-platinum text-onyx h-[28px] px-5 rounded-[2px] gap-2 transition-all duration-300 ${isTransitioning ? 'opacity-50' : 'opacity-100 hover:bg-brand-red hover:text-platinum'
                }`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
              <span className="text-[11px] font-bold uppercase tracking-wider font-geologica">Próxima Música</span>
            </button>

            {/* SPOTIFY Button */}
            <a
              href={currentTrack.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center border border-platinum/50 text-platinum h-[28px] px-5 rounded-[2px] gap-2 hover:bg-white/10 transition-colors"
            >
              <LogoSpotify className="w-4 h-4 shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider font-geologica">Spotify</span>
            </a>
          </div>

          {/* Container da linha da timeline */}
          <div className="w-full h-[1px] bg-platinum/20 relative cursor-pointer" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const newProgress = (x / rect.width) * 100;
            if (duration > 0) seek((newProgress / 100) * duration);
          }}>
            {/* Progress fill */}
            <div className="absolute left-0 top-0 bottom-0 bg-platinum" style={{ width: `${progress}%` }}></div>
            {/* Progress handle */}
            <div className="absolute top-1/2 -translate-y-1/2 w-[3px] h-[7px] bg-platinum transition-all duration-75" style={{ left: `${progress}%` }}></div>

            {/* Time below the line - posicionado absolutamente para "pendurar" fora do alinhamento da base */}
            <div className="absolute top-[1px] left-1/2 -translate-x-1/2 pt-3 pointer-events-none">
              <span className="text-[10px] text-platinum/50 tracking-widest font-geologica whitespace-nowrap">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(240, 237, 238, 1);
          color: transparent;
        }
      `}</style>
    </section>
  );
};
