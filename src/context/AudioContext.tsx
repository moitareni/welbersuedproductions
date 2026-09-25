import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import { AudioContextType, Track } from '../types';
import { TRACKS } from '../data/tracks';

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = useMemo(() => TRACKS[currentTrackIndex], [currentTrackIndex]);

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener('timeupdate', () => {
        setCurrentTime(audioRef.current?.currentTime || 0);
      });
      // Need a stable reference to nextTrack to avoid stale closures if bound directly here,
      // so we use a ref or an event listener that calls a ref to the latest nextTrack
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // Handle track ended event safely with latest state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleEnded = () => {
      const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
      playTrack(nextIndex);
    };

    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  // Synchronize audio element with state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack.audioUrl) return;

    const currentSrc = audio.src;
    const newSrc = currentTrack.audioUrl;
    
    // Check if we need to change the track
    if (!currentSrc.endsWith(newSrc)) {
      audio.src = newSrc;
      audio.load();
      setCurrentTime(0);
      
      if (isPlaying) {
        audio.play().catch(e => console.error("Error playing audio:", e));
      }
    } else {
      // Track is already loaded, just sync play/pause state
      if (isPlaying && audio.paused) {
        audio.play().catch(e => console.error("Error playing audio:", e));
      } else if (!isPlaying && !audio.paused) {
        audio.pause();
      }
    }
  }, [currentTrack, isPlaying]);

  const playTrack = (index?: number) => {
    if (typeof index === 'number') {
      setCurrentTrackIndex(index);
    }
    setIsPlaying(true);
  };

  const pauseTrack = () => {
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  const nextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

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
    analyserNode: null,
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
