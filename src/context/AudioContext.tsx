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

  // Update audio source when track changes if it wasn't done forcefully
  useEffect(() => {
    if (audioRef.current && currentTrack.audioUrl && audioRef.current.src !== currentTrack.audioUrl) {
      audioRef.current.src = currentTrack.audioUrl;
      audioRef.current.load();
      setCurrentTime(0);
    }
  }, [currentTrack]);

  const playTrack = (index?: number) => {
    const targetIndex = typeof index === 'number' ? index : currentTrackIndex;
    
    if (typeof index === 'number' && index !== currentTrackIndex) {
      setCurrentTrackIndex(targetIndex);
      setIsPlaying(true);
      if (audioRef.current && TRACKS[targetIndex].audioUrl) {
        audioRef.current.src = TRACKS[targetIndex].audioUrl!;
        audioRef.current.play().catch(e => console.error(e));
      }
    } else {
      if (audioRef.current) {
        audioRef.current.play().catch(e => console.error(e));
      }
      setIsPlaying(true);
    }
  };

  const pauseTrack = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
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
    playTrack(nextIndex);
  };

  const prevTrack = () => {
    const prevIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    playTrack(prevIndex);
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
