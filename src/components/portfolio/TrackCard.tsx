import React from 'react';
import { Track } from '../../types';

interface TrackCardProps {
  track: Track;
  isActive: boolean;
  offset: number; // -2, -1, 0, 1, 2 or other
  onClick: () => void;
}

export const TrackCard: React.FC<TrackCardProps> = ({
  track,
  isActive,
  offset,
  onClick,
}) => {
  // Compute exact 3D transform and styling parameters based on relative offset
  const getTransformStyles = (diff: number) => {
    switch (diff) {
      case 0: // Active / Center card
        return {
          transform: 'translate3d(-50%, 0, 80px) rotateY(0deg) scale(1)',
          opacity: 1,
          filter: 'brightness(1)',
          zIndex: 30,
          pointerEvents: 'auto' as const,
        };
      case -1: // Immediate Left (tucked ~50% behind center, face angled towards center)
        return {
          transform: 'translate3d(calc(-50% - 50%), 0, 0px) rotateY(28deg) scale(0.86)',
          opacity: 0.7,
          filter: 'brightness(0.5)',
          zIndex: 20,
          pointerEvents: 'auto' as const,
        };
      case 1: // Immediate Right (tucked ~50% behind center, face angled towards center)
        return {
          transform: 'translate3d(calc(-50% + 50%), 0, 0px) rotateY(-28deg) scale(0.86)',
          opacity: 0.7,
          filter: 'brightness(0.5)',
          zIndex: 20,
          pointerEvents: 'auto' as const,
        };
      case -2: // Far Left (severe perspective foreshortening)
        return {
          transform: 'translate3d(calc(-50% - 88%), 0, -80px) rotateY(48deg) scale(0.72)',
          opacity: 0.45,
          filter: 'brightness(0.35)',
          zIndex: 10,
          pointerEvents: 'auto' as const,
        };
      case 2: // Far Right (severe perspective foreshortening)
        return {
          transform: 'translate3d(calc(-50% + 88%), 0, -80px) rotateY(-48deg) scale(0.72)',
          opacity: 0.45,
          filter: 'brightness(0.35)',
          zIndex: 10,
          pointerEvents: 'auto' as const,
        };
      default: // Hidden cards
        return {
          transform: `translate3d(calc(-50% ${diff > 0 ? '+ 140%' : '- 140%'}), 0, -180px) rotateY(${
            diff > 0 ? -60 : 60
          }deg) scale(0.55)`,
          opacity: 0,
          filter: 'brightness(0.1)',
          zIndex: 0,
          pointerEvents: 'none' as const,
        };
    }
  };

  const styleConfig = getTransformStyles(offset);

  return (
    <div
      onClick={onClick}
      style={{
        transform: styleConfig.transform,
        opacity: styleConfig.opacity,
        filter: styleConfig.filter,
        zIndex: styleConfig.zIndex,
        pointerEvents: styleConfig.pointerEvents,
      }}
      className="absolute top-0 left-1/2 w-65 sm:w-75 md:w-85 lg:w-90 cursor-pointer preserve-3d transition-all duration-550 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform select-none"
    >
      <div
        className={`relative overflow-hidden p-1.5 sm:p-2 md:p-2 rounded-2xl sm:rounded-[20px] transition-all duration-500 border ${
          isActive
            ? 'bg-[#26242A]/95 border-white/20 shadow-[0_30px_70px_rgba(0,0,0,0.85)]'
            : 'bg-[#1C1B20]/90 border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] hover:border-white/20'
        }`}
      >
        {/* Top subtle rim light */}
        <div className="absolute top-0 left-8 right-8 h-px bg-linear-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

        {/* Cover Artwork Container */}
        <div className="relative aspect-square w-full rounded-[10px] sm:rounded-xl overflow-hidden bg-onyx-600 mb-1.5 sm:mb-2">
          <img
            src={track.coverUrl}
            alt={track.title}
            className="w-full h-full object-cover select-none pointer-events-none"
            loading="lazy"
          />

          {/* Active Red Atmospheric Gradient Overlay */}
          {isActive && (
            <div className="absolute inset-0 bg-linear-to-t from-brand-red/15 via-transparent to-transparent pointer-events-none" />
          )}
        </div>

        {/* Track Typography Information */}
        <div className="text-center space-y-1 pb-1 sm:pb-1.5 px-1">
          <h3 className="font-geologica text-[13px] sm:text-[15px] md:text-[17px] text-platinum tracking-wide line-clamp-2 uppercase font-extrabold leading-[1.2]">
            {track.title}
          </h3>
          <p className="font-geologica text-[9.5px] sm:text-[11px] uppercase tracking-[0.22em] text-platinum/60 font-thin line-clamp-1">
            {track.artist}
          </p>
        </div>
      </div>
    </div>
  );
};
