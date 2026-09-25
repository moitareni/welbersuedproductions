import React, { useEffect, useRef } from 'react';
import { useAudio } from '../../context/AudioContext';
import { TRACKS } from '../../data/tracks';
import { CDCarousel } from './CDCarousel';
import { AnimatedTrackHeader } from './AnimatedTrackHeader';
import { AnimatedTrackServices } from './AnimatedTrackServices';
import { RecordingBadge } from '../about/RecordingBadge';
import { SkipBack, SkipForward, Play, Pause } from 'lucide-react';
import gsap from 'gsap';

export const PortfolioSection: React.FC = () => {
  const {
    currentTrack,
    currentTrackIndex,
    isPlaying,
    togglePlay,
    nextTrack,
    prevTrack,
    playTrack,
    currentTime,
    duration,
    seek,
  } = useAudio();

  const backgroundSunRef = useRef<HTMLImageElement>(null);
  const bgSunTween = useRef<gsap.core.Tween | null>(null);

  // Real progress calculation
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const formatTime = (time: number) => {
    if (isNaN(time) || time < 0) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Background Sun rotation logic (subtle ambient movement)
  useEffect(() => {
    if (!backgroundSunRef.current) return;

    if (!bgSunTween.current) {
      bgSunTween.current = gsap.to(backgroundSunRef.current, {
        rotation: '+=360',
        duration: 25,
        ease: 'none',
        repeat: -1,
        force3D: true,
      });

      if (!isPlaying) {
        bgSunTween.current.timeScale(0).pause();
      }
    }

    if (isPlaying) {
      bgSunTween.current.play();
      gsap.to(bgSunTween.current, { timeScale: 1, duration: 1.5, overwrite: true });
    } else {
      gsap.to(bgSunTween.current, { 
        timeScale: 0, 
        duration: 2.5, 
        ease: 'power2.out',
        overwrite: true,
        onComplete: () => bgSunTween.current?.pause() 
      });
    }
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (bgSunTween.current) {
        bgSunTween.current.kill();
        bgSunTween.current = null;
      }
    };
  }, []);

  return (
    <section
      id="portfolio"
      className="relative z-30 w-full min-h-screen bg-transparent font-geologica flex flex-col justify-between py-12 md:py-16 select-none"
    >
      {/* Top Bleeding Glow */}
      <div
        className="absolute -top-[400px] left-1/2 -translate-x-1/2 w-[800px] md:w-[1200px] h-[800px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 0, 0, 0.08) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Bottom Bleeding Glow */}
      <div
        className="absolute -bottom-[400px] left-1/2 -translate-x-1/2 w-[800px] md:w-[1200px] h-[800px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 0, 0, 0.08) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Central Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 0, 0, 0.03) 0%, transparent 65%)',
        }}
      />

      {/* Background Sun Graphic Element (Subtle Ambient Behind Carousel) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none z-0 opacity-5">
        <img
          ref={backgroundSunRef}
          src="/assets/SUN-GRAPHIC-ELEMENT.svg"
          alt=""
          aria-hidden="true"
          className="w-[110vw] md:w-[70vw] max-w-200 select-none opacity-30"
          style={{ willChange: 'transform' }}
        />
      </div>

      {/* Background Dotted Graphic Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <img
          src="/assets/pontilhado-portfolio.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center select-none opacity-40"
        />
      </div>

      {/* TOP HEADER: Dot + "SÓ OS SELECIONADOS" */}
      <div className="relative z-20 w-full px-6 md:px-12 lg:px-16 hidden md:flex items-center justify-between">
        <div className="flex items-center">
          <RecordingBadge text="SÓ OS SELECIONADOS" variant="minimal" />
        </div>
      </div>

      {/* MAIN CONTENT AREA: ABSOLUTE CENTRALIZATION DIAGRAMATION */}
      <div className="relative z-20 w-full px-6 md:px-10 lg:px-14 my-auto flex items-center justify-center min-h-[450px]">
        
        {/* LEFT COLUMN: Tracklist (Alinhado mais ao topo junto ao título, como no mockup) */}
        <div className="hidden lg:flex flex-col gap-3.5 z-30 absolute left-6 md:left-10 lg:left-14 top-[5%] md:top-[8%] lg:top-[12%] w-[22%] max-w-[280px]">
          {TRACKS.map((track, idx) => {
            const isActive = idx === currentTrackIndex;
            return (
              <button
                key={track.id}
                onClick={() => playTrack(idx)}
                className="flex items-center w-full group py-1 text-left transition-all duration-200 cursor-pointer"
              >
                <span
                  className={`text-[9.5px] xl:text-[10px] uppercase tracking-wider font-geologica shrink-0 whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-platinum/50 group-hover:text-platinum'
                  }`}
                >
                  {track.title}
                </span>

                {/* Connecting Red Line */}
                <div
                  className={`grow h-[1px] mx-3 transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-red opacity-100'
                      : 'bg-brand-red/35 group-hover:bg-brand-red/70'
                  }`}
                />

                <span
                  className={`text-[10px] xl:text-[11px] font-geologica shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-brand-red font-bold'
                      : 'text-platinum/50 group-hover:text-platinum'
                  }`}
                >
                  {idx + 1}.
                </span>
              </button>
            );
          })}
        </div>

        {/* CENTER COLUMN: Track Header + 5-CD Carousel + Controls & Progress */}
        <div className="flex flex-col items-center justify-center text-center z-20 w-full max-w-[900px]">
          
          {/* Track Header: Artist, Title and Streaming Icons managed by AnimatedTrackHeader */}
          <AnimatedTrackHeader track={currentTrack} />

          {/* 5-CD Horizontal Carousel */}
          <div className="w-full my-1 flex items-center justify-center relative z-10">
            <CDCarousel
              tracks={TRACKS}
              currentIndex={currentTrackIndex}
              isPlaying={isPlaying}
              onSelectTrack={(idx) => playTrack(idx)}
            />
          </div>

          {/* Audio Controls (Prev, Play/Pause, Next) */}
          <div className="flex items-center gap-3 mt-1 lg:mt-2 mb-2 relative z-30">
            {/* Prev Button */}
            <button
              onClick={prevTrack}
              title="Faixa Anterior"
              className="group relative overflow-hidden w-10 h-8 md:w-11 md:h-9 bg-transparent border border-white rounded-[4px] flex items-center justify-center transition-colors duration-500 active:scale-95 shadow-md cursor-pointer"
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-100 group-hover:scale-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>
              <div className="relative z-10 flex items-center justify-center w-full h-full text-onyx group-hover:text-white transition-colors duration-500">
                <SkipBack className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current stroke-current" />
              </div>
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={togglePlay}
              title={isPlaying ? 'Pausar' : 'Reproduzir'}
              className="group relative overflow-hidden px-5 md:px-6 h-8 md:h-9 bg-transparent border border-white rounded-[4px] flex items-center justify-center transition-colors duration-500 active:scale-95 shadow-md cursor-pointer min-w-[90px] md:min-w-[100px]"
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-100 group-hover:scale-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>
              <div className="relative z-10 flex items-center justify-center gap-2 w-full h-full text-onyx group-hover:text-white transition-colors duration-500">
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current stroke-current" />
                    <span className="text-[11px] md:text-[12px] font-geologica font-bold tracking-wider uppercase text-current">
                      Pause
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current stroke-current ml-0.5" />
                    <span className="text-[11px] md:text-[12px] font-geologica font-bold tracking-wider uppercase text-current">
                      Play
                    </span>
                  </>
                )}
              </div>
            </button>

            {/* Next Button */}
            <button
              onClick={nextTrack}
              title="Próxima Faixa"
              className="group relative overflow-hidden w-10 h-8 md:w-11 md:h-9 bg-transparent border border-white rounded-[4px] flex items-center justify-center transition-colors duration-500 active:scale-95 shadow-md cursor-pointer"
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-100 group-hover:scale-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>
              <div className="relative z-10 flex items-center justify-center w-full h-full text-onyx group-hover:text-white transition-colors duration-500">
                <SkipForward className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current stroke-current" />
              </div>
            </button>
          </div>

          {/* Scrubber Timeline & Timestamps */}
          <div className="w-full max-w-[380px] md:max-w-[460px] flex flex-col items-center px-4 relative z-30">
            <div
              className="w-full h-[2px] bg-white/25 rounded-full relative cursor-pointer group py-1.5"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const newProgress = Math.max(0, Math.min(1, clickX / rect.width));
                if (duration > 0) seek(newProgress * duration);
              }}
            >
              {/* Progress Line */}
              <div
                className="h-[2px] bg-white rounded-full relative"
                style={{ width: `${progress}%` }}
              >
                {/* Thumb Handle */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-[9px] bg-white rounded-full transition-transform group-hover:scale-125" />
              </div>
            </div>

            {/* Time Indicator */}
            <span className="text-[10px] md:text-[11px] font-geologica tracking-widest text-platinum/60 mt-1.5">
              {formatTime(currentTime)} / {formatTime(duration || currentTrack.duration)}
            </span>
          </div>

        </div>

        {/* RIGHT COLUMN: Services in Monumental Outline Typography (Absolute on Right) */}
        <AnimatedTrackServices track={currentTrack} />

      </div>

      {/* MOBILE ONLY: Vertical Tracklist at Bottom */}
      <div className="flex lg:hidden flex-col gap-2 w-full px-6 mt-4 mb-6 z-20 max-w-[400px] mx-auto">
        {TRACKS.map((track, idx) => {
          const isActive = idx === currentTrackIndex;
          return (
            <button
              key={track.id}
              onClick={() => playTrack(idx)}
              className="flex items-center w-full group py-0.5 text-left transition-all duration-200 cursor-pointer"
            >
              <span
                className={`text-[8.5px] uppercase tracking-wider font-geologica shrink-0 whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-platinum/50 group-hover:text-platinum'
                }`}
              >
                {track.title}
              </span>

              {/* Connecting Red Line */}
              <div
                className={`grow h-[1px] mx-2 transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-red opacity-100'
                    : 'bg-brand-red/35 group-hover:bg-brand-red/70'
                }`}
              />

              <span
                className={`text-[9px] font-geologica shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-brand-red font-bold'
                    : 'text-platinum/50 group-hover:text-platinum'
                }`}
              >
                {idx + 1}.
              </span>
            </button>
          );
        })}
      </div>

    </section>
  );
};
