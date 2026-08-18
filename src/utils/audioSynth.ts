/**
 * Web Audio API Synthesis Engine for Welber Sued Music Producer Portfolio.
 * Generates rich, authentic rock/indie multi-track audio and connects directly
 * to an AnalyserNode for real-time frequency spectrum analysis.
 */

export class MusicEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private currentTrackIndex = 0;
  private timer: number | null = null;
  private currentStep = 0;

  // Track musical parameters (tempo, chords, bassline)
  private tracksConfig = [
    {
      tempo: 135,
      scale: [55, 58, 60, 62, 65, 67, 70], // D minor / pentatonic rock
      bassRoot: 36, // C2
      distortion: 12,
    },
    {
      tempo: 120,
      scale: [53, 56, 58, 60, 63, 65, 68], // F minor / post-punk
      bassRoot: 33, // A1
      distortion: 18,
    },
    {
      tempo: 148,
      scale: [57, 60, 62, 64, 67, 69, 72], // A minor / alternative rock
      bassRoot: 38, // D2
      distortion: 25,
    },
  ];

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.8;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);

      this.analyser.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public play(trackIndex: number = 0) {
    this.init();
    this.currentTrackIndex = trackIndex % this.tracksConfig.length;
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.currentStep = 0;
    this.scheduleNotes();
  }

  public pause() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public switchTrack(trackIndex: number) {
    this.currentTrackIndex = trackIndex % this.tracksConfig.length;
    this.currentStep = 0;
    if (this.isPlaying) {
      this.pause();
      this.play(this.currentTrackIndex);
    }
  }

  private scheduleNotes() {
    if (!this.ctx || !this.analyser) return;

    const config = this.tracksConfig[this.currentTrackIndex];
    const stepDurationMs = (60 / config.tempo / 4) * 1000; // 16th notes

    this.timer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.analyser) return;
      const now = this.ctx.currentTime;
      const step = this.currentStep % 16;

      // 1. Kick Drum (steps 0, 4, 8, 10, 12)
      if (step === 0 || step === 4 || step === 8 || step === 10 || step === 12) {
        this.playKick(now);
      }

      // 2. Snare Drum (steps 4, 12)
      if (step === 4 || step === 12) {
        this.playSnare(now);
      }

      // 3. Hi-Hats (every step with velocity accent)
      this.playHiHat(now, step % 2 === 0 ? 0.08 : 0.04);

      // 4. Bass Line
      if (step % 2 === 0) {
        const noteOffset = (step === 8 || step === 10) ? 5 : (step === 14 ? 7 : 0);
        const bassFreq = this.midiToFreq(config.bassRoot + noteOffset);
        this.playBass(now, bassFreq, stepDurationMs / 1000 * 1.8);
      }

      // 5. Guitar / Synth Chords
      if (step === 0 || step === 3 || step === 6 || step === 10 || step === 12) {
        const rootIndex = (Math.floor(this.currentStep / 16) + (step >= 8 ? 2 : 0)) % config.scale.length;
        const note1 = config.scale[rootIndex];
        const note2 = config.scale[(rootIndex + 2) % config.scale.length];
        const note3 = config.scale[(rootIndex + 4) % config.scale.length];

        this.playGuitarNote(now, this.midiToFreq(note1), 0.25);
        this.playGuitarNote(now, this.midiToFreq(note2), 0.22);
        this.playGuitarNote(now, this.midiToFreq(note3 + 12), 0.18);
      }

      this.currentStep++;
    }, stepDurationMs);
  }

  private playKick(time: number) {
    if (!this.ctx || !this.analyser) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(32, time + 0.08);

    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

    osc.connect(gain);
    gain.connect(this.analyser);

    osc.start(time);
    osc.stop(time + 0.12);
  }

  private playSnare(time: number) {
    if (!this.ctx || !this.analyser) return;
    // Noise buffer
    const bufferSize = this.ctx.sampleRate * 0.1;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.analyser);

    noise.start(time);
    noise.stop(time + 0.1);
  }

  private playHiHat(time: number, vol: number) {
    if (!this.ctx || !this.analyser) return;
    const bufferSize = this.ctx.sampleRate * 0.04;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.analyser);

    noise.start(time);
    noise.stop(time + 0.04);
  }

  private playBass(time: number, freq: number, duration: number) {
    if (!this.ctx || !this.analyser) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, time);
    filter.frequency.exponentialRampToValueAtTime(120, time + duration);

    gain.gain.setValueAtTime(0.55, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.analyser);

    osc.start(time);
    osc.stop(time + duration);
  }

  private playGuitarNote(time: number, freq: number, duration: number) {
    if (!this.ctx || !this.analyser) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.004, time); // slight detune

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, time);
    filter.Q.value = 2.5;

    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.analyser);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  }

  private midiToFreq(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
}

export const musicEngine = new MusicEngine();
