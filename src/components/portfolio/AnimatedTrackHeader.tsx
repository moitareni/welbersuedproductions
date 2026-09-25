import React, { useLayoutEffect, useRef, useState } from 'react';
import { Track } from '../../types';
import gsap from 'gsap';

interface AnimatedTrackHeaderProps {
  track: Track;
}

const splitTextToChars = (text: string, trackId: string) => {
  return text.split(' ').map((word, wIdx, arr) => (
    <React.Fragment key={`${trackId}-word-${wIdx}`}>
      <span className="inline-block whitespace-nowrap">
        {word.split('').map((char, cIdx) => (
          <span
            key={`${trackId}-char-${wIdx}-${cIdx}`}
            className="inline-block track-title-char will-change-transform"
          >
            {char}
          </span>
        ))}
      </span>
      {wIdx < arr.length - 1 && <span className="inline-block w-[0.25em]">&nbsp;</span>}
    </React.Fragment>
  ));
};

export const AnimatedTrackHeader: React.FC<AnimatedTrackHeaderProps> = ({ track }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [renderTrack, setRenderTrack] = useState<Track>(track);

  // Guardamos as timelines em andamento para podermos interrompê-las suavemente (kill) em vez de desfazer tudo (revert)
  const currentTl = useRef<gsap.core.Timeline | null>(null);

  // Efeito 1: Transição de Saída (quando a prop muda e não é a que está renderizada)
  useLayoutEffect(() => {
    if (track.id === renderTrack.id) return;
    if (!containerRef.current) return;

    // Mata qualquer animação em andamento (seja a entrada do título anterior que nem tinha terminado)
    if (currentTl.current) {
      currentTl.current.kill();
    }

    const chars = containerRef.current.querySelectorAll('.track-title-char');
    const meta = containerRef.current.querySelectorAll('.track-meta');

    // Cria a animação de saída a partir de onde os itens já estão
    currentTl.current = gsap.timeline({
      onComplete: () => {
        // Ao finalizar, renderiza o novo texto
        setRenderTrack(track);
      }
    });

    currentTl.current.to(chars, {
      y: 10,
      opacity: 0,
      filter: 'blur(2px)',
      duration: 0.25,
      stagger: 0.01,
      ease: 'power2.in',
    }, 0).to(meta, {
      y: 10,
      opacity: 0,
      filter: 'blur(0px)', // Meta nunca deve ficar borrado
      duration: 0.25,
      ease: 'power2.in',
    }, 0);

    return () => {
      // Usamos kill em vez de revert! Revert forçaria as propriedades para o default e faria o texto piscar todo visível de uma vez.
      if (currentTl.current) currentTl.current.kill();
    };
  }, [track.id, renderTrack.id]); // Ouve mudanças da prop em relação ao que está renderizado

  // Efeito 2: Transição de Entrada (quando o state internal atualizou com a música nova e ela combinou)
  useLayoutEffect(() => {
    if (track.id !== renderTrack.id) return;
    if (!containerRef.current) return;

    // Se estiver rodando algo, para.
    if (currentTl.current) {
      currentTl.current.kill();
    }

    const chars = containerRef.current.querySelectorAll('.track-title-char');
    const meta = containerRef.current.querySelectorAll('.track-meta');

    currentTl.current = gsap.timeline();

    // Configura as novas letras/textos para estarem ocultos
    gsap.set(chars, { opacity: 0, y: 15, filter: 'blur(4px)' });
    gsap.set(meta, { y: 10, opacity: 0, filter: 'blur(0px)' });

    currentTl.current.to(meta, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
    })
      .to(chars, {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1,
        stagger: { amount: 0.8, from: 'random' },
        ease: 'power3.out',
      }, '-=0.3');

    return () => {
      if (currentTl.current) currentTl.current.kill();
    };
  }, [renderTrack.id, track.id]); // Roda quando o renderTrack termina de assumir a nova faixa

  return (
    // Altura fixa ajustada para ficar perto do CD e não gerar vãos.
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-end w-full h-[120px] md:h-[150px] mb-1 px-4 text-center pointer-events-none"
    >
      <span className="track-meta font-geologica text-[10px] md:text-[11px] tracking-[0.25em] text-platinum/60 uppercase font-medium opacity-0">
        {renderTrack.artist}
      </span>

      <h2 className="font-brand-title text-brand-red text-3xl sm:text-4xl md:text-5xl lg:text-5xl tracking-tight uppercase font-black mt-1 mb-2">
        {splitTextToChars(renderTrack.title, renderTrack.id)}
      </h2>

      {/* Streaming Links */}
      <div className="track-meta flex items-center gap-3 opacity-0 pointer-events-auto mt-2">
        <a
          href={renderTrack.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Ouvir no Spotify"
          className="flex items-center justify-center transition-transform hover:scale-110"
        >
          <img src="/assets/icons/spotify-icon.svg" alt="Spotify" className="w-7 h-7 md:w-8 md:h-8 object-contain" />
        </a>

        <a
          href={renderTrack.youtubeUrl || 'https://youtube.com'}
          target="_blank"
          rel="noopener noreferrer"
          title="Assistir no YouTube"
          className="flex items-center justify-center transition-transform hover:scale-110"
        >
          <img src="/assets/icons/youtube-icon.svg" alt="YouTube" className="w-7 h-7 md:w-8 md:h-8 object-contain" />
        </a>
      </div>
    </div>
  );
};
