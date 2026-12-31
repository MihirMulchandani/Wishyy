import { type MelodyId } from './wishData';

interface NoteEvent {
  freq: number;
  time: number;
  dur: number;
  gain?: number;
  harmony?: number;
}

function m(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12);
}

const SEQUENCES: Record<MelodyId, { length: number; timbre: 'musicbox' | 'chimes' | 'kalimba'; notes: NoteEvent[] }> = {
  musicbox: {
    length: 9.6,
    timbre: 'musicbox',
    notes: [
      { freq: m(72), time: 0.0, dur: 1.4, harmony: m(65), gain: 0.14 },
      { freq: m(76), time: 0.4, dur: 1.2, gain: 0.12 },
      { freq: m(79), time: 0.8, dur: 1.4, gain: 0.12 },
      { freq: m(77), time: 1.2, dur: 1.5, harmony: m(62), gain: 0.13 },
      { freq: m(74), time: 1.6, dur: 1.2, gain: 0.1 },
      { freq: m(72), time: 2.0, dur: 1.2, gain: 0.11 },

      { freq: m(76), time: 2.4, dur: 1.5, harmony: m(60), gain: 0.13 },
      { freq: m(79), time: 2.8, dur: 1.2, gain: 0.11 },
      { freq: m(81), time: 3.2, dur: 1.4, gain: 0.12 },
      { freq: m(79), time: 3.6, dur: 1.5, harmony: m(58), gain: 0.12 },
      { freq: m(74), time: 4.0, dur: 1.2, gain: 0.1 },
      { freq: m(77), time: 4.4, dur: 1.2, gain: 0.1 },

      { freq: m(72), time: 4.8, dur: 1.4, harmony: m(65), gain: 0.14 },
      { freq: m(77), time: 5.2, dur: 1.2, gain: 0.12 },
      { freq: m(81), time: 5.6, dur: 1.4, gain: 0.13 },
      { freq: m(84), time: 6.0, dur: 1.6, harmony: m(64), gain: 0.14 },
      { freq: m(81), time: 6.4, dur: 1.2, gain: 0.11 },
      { freq: m(79), time: 6.8, dur: 1.2, gain: 0.11 },

      { freq: m(77), time: 7.2, dur: 1.8, harmony: m(58), gain: 0.12 },
      { freq: m(74), time: 7.6, dur: 1.4, gain: 0.1 },
      { freq: m(76), time: 8.0, dur: 1.4, harmony: m(60), gain: 0.11 },
      { freq: m(72), time: 8.4, dur: 1.6, gain: 0.12 },
      { freq: m(69), time: 8.8, dur: 1.6, gain: 0.09 },
    ],
  },

  // Sweet music-box Happy Birthday in F major
  birthday: {
    length: 10.6,
    timbre: 'musicbox',
    notes: [
      { freq: m(72), time: 0.0, dur: 0.55, gain: 0.12 },
      { freq: m(72), time: 0.35, dur: 0.4, gain: 0.11 },
      { freq: m(74), time: 0.65, dur: 0.9, harmony: m(65), gain: 0.14 },
      { freq: m(72), time: 1.35, dur: 0.9, gain: 0.13 },
      { freq: m(77), time: 2.05, dur: 0.9, gain: 0.14 },
      { freq: m(76), time: 2.75, dur: 1.5, harmony: m(60), gain: 0.14 },

      { freq: m(72), time: 3.7, dur: 0.55, gain: 0.12 },
      { freq: m(72), time: 4.05, dur: 0.4, gain: 0.11 },
      { freq: m(74), time: 4.35, dur: 0.9, harmony: m(60), gain: 0.14 },
      { freq: m(72), time: 5.05, dur: 0.9, gain: 0.13 },
      { freq: m(79), time: 5.75, dur: 0.9, gain: 0.14 },
      { freq: m(77), time: 6.45, dur: 1.5, harmony: m(65), gain: 0.14 },

      { freq: m(72), time: 7.4, dur: 0.5, gain: 0.12 },
      { freq: m(72), time: 7.75, dur: 0.35, gain: 0.11 },
      { freq: m(84), time: 8.0, dur: 0.85, harmony: m(65), gain: 0.14 },
      { freq: m(81), time: 8.55, dur: 0.75, gain: 0.13 },
      { freq: m(77), time: 9.0, dur: 0.75, harmony: m(58), gain: 0.13 },
      { freq: m(76), time: 9.45, dur: 0.75, gain: 0.12 },
      { freq: m(74), time: 9.85, dur: 1.1, gain: 0.12 },
    ],
  },

  chimes: {
    length: 10.0,
    timbre: 'chimes',
    notes: [
      { freq: m(60), time: 0.0, dur: 1.4, gain: 0.11 },
      { freq: m(65), time: 0.65, dur: 1.8, harmony: m(53), gain: 0.14 },
      { freq: m(65), time: 1.35, dur: 1.0, gain: 0.1 },
      { freq: m(65), time: 1.7, dur: 1.3, gain: 0.12 },
      { freq: m(69), time: 2.35, dur: 1.8, harmony: m(57), gain: 0.13 },

      { freq: m(67), time: 3.05, dur: 1.6, harmony: m(55), gain: 0.13 },
      { freq: m(65), time: 3.7, dur: 1.0, gain: 0.11 },
      { freq: m(67), time: 4.05, dur: 1.2, gain: 0.11 },
      { freq: m(69), time: 4.65, dur: 1.3, gain: 0.12 },
      { freq: m(65), time: 5.25, dur: 1.6, harmony: m(53), gain: 0.13 },

      { freq: m(65), time: 5.95, dur: 1.2, gain: 0.11 },
      { freq: m(69), time: 6.45, dur: 1.3, gain: 0.12 },
      { freq: m(72), time: 7.05, dur: 2.0, harmony: m(58), gain: 0.14 },
      { freq: m(74), time: 7.9, dur: 1.8, harmony: m(62), gain: 0.14 },
      { freq: m(72), time: 8.65, dur: 1.8, harmony: m(60), gain: 0.13 },
      { freq: m(69), time: 9.25, dur: 1.6, gain: 0.11 },
    ],
  },

  kalimba: {
    length: 7.2,
    timbre: 'kalimba',
    notes: [
      { freq: m(72), time: 0.0, dur: 0.7, harmony: m(60), gain: 0.15 },
      { freq: m(76), time: 0.3, dur: 0.7, gain: 0.12 },
      { freq: m(79), time: 0.6, dur: 0.8, gain: 0.14 },
      { freq: m(76), time: 0.9, dur: 0.6, gain: 0.11 },
      { freq: m(81), time: 1.2, dur: 0.9, harmony: m(65), gain: 0.15 },
      { freq: m(79), time: 1.5, dur: 0.6, gain: 0.11 },

      { freq: m(76), time: 1.8, dur: 0.7, harmony: m(57), gain: 0.14 },
      { freq: m(72), time: 2.1, dur: 0.7, gain: 0.12 },
      { freq: m(74), time: 2.4, dur: 0.8, harmony: m(62), gain: 0.14 },
      { freq: m(79), time: 2.7, dur: 0.7, gain: 0.12 },
      { freq: m(76), time: 3.0, dur: 1.0, harmony: m(60), gain: 0.13 },

      { freq: m(79), time: 3.6, dur: 0.7, harmony: m(64), gain: 0.15 },
      { freq: m(84), time: 3.9, dur: 0.9, gain: 0.14 },
      { freq: m(81), time: 4.2, dur: 0.7, gain: 0.12 },
      { freq: m(79), time: 4.5, dur: 0.7, gain: 0.12 },
      { freq: m(77), time: 4.8, dur: 0.8, harmony: m(62), gain: 0.14 },
      { freq: m(74), time: 5.1, dur: 0.6, gain: 0.11 },

      { freq: m(72), time: 5.4, dur: 0.8, harmony: m(60), gain: 0.14 },
      { freq: m(76), time: 5.7, dur: 0.7, gain: 0.12 },
      { freq: m(79), time: 6.0, dur: 1.0, harmony: m(67), gain: 0.14 },
      { freq: m(76), time: 6.4, dur: 0.9, gain: 0.12 },
      { freq: m(72), time: 6.7, dur: 1.2, gain: 0.13 },
    ],
  },
};

class CuteAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private isPlaying = false;
  private currentMelody: MelodyId = 'musicbox';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.55;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    dur: number,
    peakGain: number,
    timbre: 'musicbox' | 'chimes' | 'kalimba'
  ): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = timbre === 'kalimba' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + (timbre === 'chimes' ? 0.025 : 0.01));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(env);
    env.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.05);

    const overtone = ctx.createOscillator();
    const overEnv = ctx.createGain();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * (timbre === 'musicbox' ? 2 : 3), startTime);

    overEnv.gain.setValueAtTime(0.0001, startTime);
    overEnv.gain.linearRampToValueAtTime(peakGain * 0.16, startTime + 0.008);
    overEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + dur * 0.55);

    overtone.connect(overEnv);
    overEnv.connect(dest);
    overtone.start(startTime);
    overtone.stop(startTime + dur * 0.6 + 0.03);
  }

  private scheduleLoop(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const seq = SEQUENCES[this.currentMelody];
    const baseTime = ctx.currentTime + 0.06;

    for (const note of seq.notes) {
      this.playTone(ctx, this.masterGain, note.freq, baseTime + note.time, note.dur, note.gain ?? 0.12, seq.timbre);
      if (note.harmony) {
        this.playTone(ctx, this.masterGain, note.harmony, baseTime + note.time, note.dur * 1.15, (note.gain ?? 0.12) * 0.55, seq.timbre);
      }
    }

    if (this.loopTimer !== null) window.clearTimeout(this.loopTimer);
    this.loopTimer = window.setTimeout(() => this.scheduleLoop(), seq.length * 1000);
  }

  startMusic(melody: MelodyId): void {
    this.currentMelody = melody;
    this.ensureContext();
    if (this.isPlaying) {
      this.stopMusic();
    }
    this.isPlaying = true;
    this.scheduleLoop();
  }

  switchMelody(melody: MelodyId): void {
    const wasPlaying = this.isPlaying;
    this.currentMelody = melody;
    if (wasPlaying) {
      this.stopMusic();
      this.isPlaying = true;
      this.scheduleLoop();
    }
  }

  stopMusic(): void {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }

  playSfx(kind: 'open' | 'gift' | 'hug' | 'kiss' | 'sparkle' | 'pop' | 'blow' | 'slice'): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + 0.01;

    switch (kind) {
      case 'open': {
        [65, 69, 72, 77, 81].forEach((n, i) => {
          this.playTone(ctx, this.masterGain!, m(n), now + i * 0.07, 0.85, 0.13, 'musicbox');
        });
        break;
      }
      case 'gift': {
        [72, 76, 79, 84].forEach((n, i) => {
          this.playTone(ctx, this.masterGain!, m(n), now + i * 0.06, 0.65, 0.13, 'kalimba');
        });
        break;
      }
      case 'hug': {
        [60, 64, 67, 72].forEach((n, i) => {
          this.playTone(ctx, this.masterGain!, m(n), now + i * 0.08, 1.0, 0.11, 'chimes');
        });
        break;
      }
      case 'kiss': {
        this.playTone(ctx, this.masterGain!, m(84), now, 0.25, 0.12, 'musicbox');
        this.playTone(ctx, this.masterGain!, m(88), now + 0.06, 0.35, 0.13, 'musicbox');
        this.playTone(ctx, this.masterGain!, m(91), now + 0.12, 0.5, 0.1, 'musicbox');
        break;
      }
      case 'sparkle': {
        [79, 83, 86, 88, 91].forEach((n, i) => {
          this.playTone(ctx, this.masterGain!, m(n), now + i * 0.055, 0.55, 0.1, 'musicbox');
        });
        break;
      }
      case 'pop': {
        this.playTone(ctx, this.masterGain!, m(74), now, 0.18, 0.09, 'kalimba');
        break;
      }
      case 'blow': {
        // Gentle filtered pink-ish air puff + soft sparkle note
        const bufSize = Math.floor(ctx.sampleRate * 0.28);
        const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(950, now);
        filter.frequency.exponentialRampToValueAtTime(380, now + 0.28);
        filter.Q.value = 1.4;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(0.28, now + 0.04);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

        noise.connect(filter);
        filter.connect(env);
        env.connect(this.masterGain);
        noise.start(now);
        noise.stop(now + 0.3);
        break;
      }
      case 'slice': {
        this.playTone(ctx, this.masterGain!, m(76), now, 0.22, 0.11, 'kalimba');
        this.playTone(ctx, this.masterGain!, m(79), now + 0.08, 0.3, 0.12, 'kalimba');
        this.playTone(ctx, this.masterGain!, m(84), now + 0.16, 0.55, 0.13, 'musicbox');
        break;
      }
    }
  }
}

export const audioEngine = new CuteAudioEngine();
