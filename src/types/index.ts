export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  coverUrl: string;
  audioUrl?: string;
  duration: number; // in seconds
  formattedDuration: string;
  spotifyUrl: string;
  youtubeUrl?: string;
  services: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  band?: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AudioContextType {
  isPlaying: boolean;
  currentTrackIndex: number;
  currentTrack: Track;
  currentTime: number;
  duration: number;
  playTrack: (index?: number) => void;
  pauseTrack: () => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (time: number) => void;
  analyserNode: AnalyserNode | null;
  audioFrequencyData: Uint8Array | null;
}
