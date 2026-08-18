import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import { AudioContextType, Track } from '../types';
import { TRACKS } from '../data/tracks';
import { musicEngine } from '../utils/audioSynth';

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(116); // starting at realistic 1:56 from design
  const timerRef = useRef<number | null>(null);

  const currentTrack = useMemo(() => TRACKS[currentTrackIndex], [currentTrackIndex]);

  const playTrack = (index?: number) => {
    const targetIndex = typeof index === 'number' ? index : currentTrackIndex;
    if (typeof index === 'number' && index !== currentTrackIndex) {
      setCurrentTrackIndex(index);
      musicEngine.switchTrack(index);
    } else {
      musicEngine.play(targetIndex);
    }
    setIsPlaying(true);
  };

  const pauseTrack = () => {
    musicEngine.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  };

  const nextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    setCurrentTrackIndex(nextIndex);
    musicEngine.switchTrack(nextIndex);
    if (!isPlaying) {
      setIsPlaying(true);
      musicEngine.play(nextIndex);
    }
  };

  const prevTrack = () => {
    const prevIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentTrackIndex(prevIndex);
    musicEngine.switchTrack(prevIndex);
    if (!isPlaying) {
      setIsPlaying(true);
      musicEngine.play(prevIndex);
    }
  };

  const seek = (time: number) => {
    setCurrentTime(time);
  };

  // Timer simulation for track duration
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrack.duration) {
            nextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentTrack.duration]);

  const value = {
    isPlaying,
    currentTrackIndex,
    currentTrack,
    currentTime,
    duration: currentTrack.duration,
    playTrack,
    pauseTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    analyserNode: musicEngine.getAnalyser(),
    audioFrequencyData: null,
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
