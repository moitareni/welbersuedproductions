import React from 'react';

export const StudioFallback: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center bg-onyx-400 border border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-brand-red/10 to-transparent" />
      <div className="text-center p-8 z-10 space-y-3">
        <img
          src="/assets/CLAVE.svg"
          alt="Studio"
          className="w-12 h-12 mx-auto opacity-40 animate-pulse-subtle"
        />
        <p className="text-xs uppercase tracking-widest text-platinum/50 font-mono">
          Welber Sued Studio Environment
        </p>
      </div>
    </div>
  );
};
