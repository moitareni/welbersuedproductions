import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useAudio } from '../../context/AudioContext';
import { TRACKS } from '../../data/tracks';
import { TrackCard } from './TrackCard';

export const SpatialPlayer3D: React.FC = () => {
  const {
    currentTrackIndex,
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    prevTrack,
    playTrack,
    currentTime,
    duration,
    seek,
  } = useAudio();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Calculate circular offset (-2, -1, 0, 1, 2)
  const getCardOffset = (index: number) => {
    const total = TRACKS.length;
    let diff = (index - currentTrackIndex) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextTrack();
      } else if (e.key === 'ArrowLeft') {
        prevTrack();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    },
    [nextTrack, prevTrack, togglePlay]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX;
    const threshold = 45;

    if (diff < -threshold) {
      nextTrack();
    } else if (diff > threshold) {
      prevTrack();
    }
    setTouchStartX(null);
  };

  // Mouse Drag Swipe Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - dragStartX;
    const threshold = 50;

    if (diff < -threshold) {
      nextTrack();
    } else if (diff > threshold) {
      prevTrack();
    }
    setIsDragging(false);
  };

  // Interactive Scrubber Progress
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = Math.max(0, Math.min(1, clickX / rect.width));
    seek(newPercent * duration);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-5xl mx-auto flex flex-col items-center select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => setIsDragging(false)}
    >
      {/* 3D Coverflow Perspective Stage */}
      <div className="relative w-full h-95 sm:h-110h-[480px] lg:h-127.5 preserve-3d perspective-1200 overflow-visible flex items-center justify-center">
        {TRACKS.map((track, idx) => {
          const offset = getCardOffset(idx);
          return (
            <TrackCard
              key={track.id}
              track={track}
              isActive={idx === currentTrackIndex}
              offset={offset}
              onClick={() => {
                if (idx === currentTrackIndex) {
                  togglePlay();
                } else {
                  playTrack(idx);
                }
              }}
            />
          );
        })}
      </div>

      {/* Sleek Glass Transport Player Bar */}
      <div className="relative z-40 w-full max-w-1706 sm:mt-8 glass-player rounded-2xl sm:rounded-[20px] px-5 sm:px-7 py-3 sm:py-3.5 flex items-center justify-between gap-4 sm:gap-6 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
        {/* Playback Transport Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          {/* Previous Track */}
          <button
            onClick={prevTrack}
            aria-label="Faixa anterior"
            className="w-8 h-8 flex items-center justify-center text-platinum/70 hover:text-white transition-all active:scale-95 group"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="group-hover:-translate-x-0.5 transition-transform"
            >
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          {/* Play / Pause Toggle */}
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
            className="w-8 h-8 flex items-center justify-center text-white hover:text-brand-red transition-all active:scale-95"
          >
            {isPlaying ? (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Next Track */}
          <button
            onClick={nextTrack}
            aria-label="Próxima faixa"
            className="w-8 h-8 flex items-center justify-center text-platinum/70 hover:text-white transition-all active:scale-95 group"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="group-hover:translate-x-0.5 transition-transform"
            >
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>

        {/* Center Progress Bar & Time */}
        <div className="flex-1 flex items-center gap-3 sm:gap-4 min-w-35">
          <div
            onClick={handleProgressBarClick}
            className="flex-1 h-1 sm:h-1.5 bg-white/15 rounded-full overflow-hidden cursor-pointer relative hover:h-2 transition-all group"
            title="Avançar / Retroceder"
          >
            <div
              className="h-full bg-white/90 group-hover:bg-brand-red transition-colors duration-200 rounded-full relative"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Time Display */}
          <div className="text-[11px] sm:text-xs font-mono text-platinum/70 tracking-wider whitespace-nowrap">
            <span className="text-platinum">{formatTime(currentTime)}</span> / {formatTime(duration)}
          </div>
        </div>

        {/* Right: Spotify CTA Link */}
        <a
          href={currentTrack.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.25em] text-platinum/80 hover:text-white transition-all group font-normal shrink-0"
        >
          <img
            src="/assets/SPOTIFY-LOGO.svg"
            alt="Spotify"
            className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:scale-110 transition-transform"
          />
          <span className="hidden sm:inline-block">OUVIR NO SPOTIFY</span>
        </a>
      </div>
    </div>
  );
};
