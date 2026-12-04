import type { BgmTrack, SfxType, SpeakerRole } from '@objection-git/core';

interface TrackDefinition {
  bpm: number;
  lead: Array<number | null>; // MIDI note numbers
  bass: Array<number | null>;
  arp?: Array<number | null>;
  wave: OscillatorType;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 100% original chiptune sequences inspired by classic handheld courtroom drama
const TRACKS: Record<Exclude<BgmTrack, 'none'>, TrackDefinition> = {
  lobby: {
    bpm: 104,
    wave: 'triangle',
    lead: [
      64, null, 67, null, 71, null, 69, null,
      67, null, 64, null, 62, null, null, null,
      64, null, 67, null, 72, null, 71, null,
      69, null, 66, null, 67, null, null, null,
    ],
    bass: [
      40, null, null, 40, 47, null, null, null,
      43, null, null, 43, 42, null, null, null,
      40, null, null, 40, 48, null, null, null,
      45, null, 42, null, 43, null, null, null,
    ],
  },
  examination: {
    bpm: 132,
    wave: 'square',
    lead: [
      60, null, 63, 67, 65, null, 63, 62,
      60, null, 58, 60, 63, null, null, null,
      67, null, 68, 70, 68, null, 67, 65,
      63, null, 62, 60, 62, null, 67, null,
    ],
    bass: [
      36, 36, 48, 36, 39, 39, 51, 39,
      41, 41, 53, 41, 43, 43, 55, 43,
      36, 36, 48, 36, 44, 44, 56, 44,
      41, 41, 53, 41, 43, 43, 46, 43,
    ],
  },
  pursuit: {
    bpm: 164,
    wave: 'square',
    lead: [
      69, 72, 76, 72, 79, null, 76, 74,
      72, 74, 76, 72, 71, null, 69, null,
      69, 72, 76, 79, 81, null, 79, 76,
      74, 76, 74, 72, 71, 69, 71, 76,
    ],
    bass: [
      45, 45, 57, 45, 45, 45, 57, 45,
      41, 41, 53, 41, 43, 43, 55, 43,
      45, 45, 57, 45, 48, 48, 60, 48,
      41, 41, 53, 41, 43, 43, 55, 47,
    ],
    arp: [
      69, 72, 76, 72, 69, 72, 76, 72,
      65, 69, 72, 69, 67, 71, 74, 71,
      69, 72, 76, 72, 72, 76, 79, 76,
      65, 69, 72, 69, 67, 71, 76, 71,
    ],
  },
  verdict: {
    bpm: 118,
    wave: 'triangle',
    lead: [
      60, null, 64, null, 67, null, 72, null,
      71, null, 67, null, 69, null, null, null,
      65, null, 69, null, 72, null, 76, null,
      74, null, 71, null, 72, null, null, null,
    ],
    bass: [
      48, null, 55, null, 48, null, 55, null,
      43, null, 50, null, 45, null, 52, null,
      41, null, 48, null, 41, null, 48, null,
      43, null, 50, null, 48, null, null, null,
    ],
  },
};

export class ChiptuneAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private muted = false;
  private volume = 0.5;
  private currentTrack: BgmTrack = 'none';
  private stepIndex = 0;
  private timerId: number | null = null;
  private lastBlipTime = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.bgmGain.gain.value = 0.24;
      this.sfxGain.gain.value = 0.65;

      this.bgmGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public playTrack(track: BgmTrack): void {
    if (track === this.currentTrack) return;
    this.stopBgm();
    this.currentTrack = track;
    if (track === 'none') return;

    const def = TRACKS[track];
    this.stepIndex = 0;
    const stepMs = Math.round((60_000 / def.bpm) / 2);

    const tick = () => {
      if (this.currentTrack !== track) return;
      const ctx = this.ctx;
      if (ctx && ctx.state === 'running' && !this.muted && this.bgmGain) {
        const now = ctx.currentTime;
        const idx = this.stepIndex % def.lead.length;
        const dur = (stepMs / 1000) * 0.85;

        const leadNote = def.lead[idx];
        if (leadNote !== null) {
          this.scheduleTone(ctx, this.bgmGain, midiToFreq(leadNote), def.wave, now, dur, 0.22);
        }

        const bassNote = def.bass[idx];
        if (bassNote !== null) {
          this.scheduleTone(ctx, this.bgmGain, midiToFreq(bassNote), 'triangle', now, dur * 0.9, 0.32);
        }

        const arpNote = def.arp?.[idx];
        if (arpNote !== null && arpNote !== undefined) {
          this.scheduleTone(ctx, this.bgmGain, midiToFreq(arpNote), 'square', now, dur * 0.45, 0.09);
        }

        // Light hi-hat pulse on pursuit/examination
        if ((track === 'pursuit' || track === 'examination') && idx % 2 === 1) {
          this.scheduleNoise(ctx, this.bgmGain, now, 0.025, 0.05, 4500);
        }
      }
      this.stepIndex += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, stepMs);
  }

  public stopBgm(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.currentTrack = 'none';
  }

  public playBlip(speaker: SpeakerRole): void {
    if (this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastBlipTime < 48) return;
    this.lastBlipTime = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const pitchMap: Record<SpeakerRole, { freq: number; wave: OscillatorType }> = {
      defense: { freq: 440, wave: 'square' },
      prosecutor: { freq: 315, wave: 'sawtooth' },
      judge: { freq: 215, wave: 'triangle' },
      witness: { freq: 520, wave: 'square' },
      narrator: { freq: 620, wave: 'triangle' },
    };

    const { freq, wave } = pitchMap[speaker];
    const jitter = (Math.random() - 0.5) * 26;
    this.scheduleTone(ctx, this.sfxGain, freq + jitter, wave, now, 0.036, 0.14);
  }

  public playSfx(type: SfxType): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    switch (type) {
      case 'desk_slam': {
        this.scheduleSweep(ctx, this.sfxGain, 170, 42, 'triangle', now, 0.19, 0.65);
        this.scheduleNoise(ctx, this.sfxGain, now, 0.14, 0.42, 650);
        break;
      }
      case 'gavel': {
        // Double wooden knock
        for (const offset of [0, 0.19]) {
          this.scheduleSweep(ctx, this.sfxGain, 420, 150, 'square', now + offset, 0.08, 0.4);
          this.scheduleNoise(ctx, this.sfxGain, now + offset, 0.06, 0.35, 1400);
        }
        break;
      }
      case 'objection': {
        // Dramatic brass-like chord burst + slam
        this.scheduleNoise(ctx, this.sfxGain, now, 0.12, 0.35, 900);
        for (const midi of [57, 64, 69, 73]) {
          this.scheduleTone(ctx, this.sfxGain, midiToFreq(midi), 'sawtooth', now, 0.28, 0.18);
        }
        this.scheduleSweep(ctx, this.sfxGain, 240, 720, 'square', now, 0.14, 0.2);
        break;
      }
      case 'shock': {
        this.scheduleSweep(ctx, this.sfxGain, 880, 140, 'sawtooth', now, 0.26, 0.32);
        this.scheduleNoise(ctx, this.sfxGain, now, 0.16, 0.25, 2200);
        break;
      }
      case 'evidence': {
        this.scheduleTone(ctx, this.sfxGain, midiToFreq(72), 'square', now, 0.08, 0.22);
        this.scheduleTone(ctx, this.sfxGain, midiToFreq(79), 'square', now + 0.08, 0.14, 0.24);
        break;
      }
      case 'damage': {
        this.scheduleSweep(ctx, this.sfxGain, 300, 75, 'sawtooth', now, 0.24, 0.45);
        this.scheduleNoise(ctx, this.sfxGain, now, 0.18, 0.3, 800);
        break;
      }
      case 'verdict': {
        // Triple gavel + fanfare chord
        this.scheduleSweep(ctx, this.sfxGain, 440, 140, 'square', now, 0.09, 0.4);
        this.scheduleSweep(ctx, this.sfxGain, 440, 140, 'square', now + 0.18, 0.09, 0.4);
        for (const [i, midi] of [60, 64, 67, 72].entries()) {
          this.scheduleTone(ctx, this.sfxGain, midiToFreq(midi), 'square', now + 0.34 + i * 0.04, 0.48, 0.16);
        }
        break;
      }
    }
  }

  private scheduleTone(
    ctx: AudioContext,
    target: AudioNode,
    freq: number,
    wave: OscillatorType,
    startTime: number,
    duration: number,
    peakGain: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(target);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  private scheduleSweep(
    ctx: AudioContext,
    target: AudioNode,
    fromFreq: number,
    toFreq: number,
    wave: OscillatorType,
    startTime: number,
    duration: number,
    peakGain: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(fromFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, toFreq), startTime + duration);

    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(target);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  private scheduleNoise(
    ctx: AudioContext,
    target: AudioNode,
    startTime: number,
    duration: number,
    peakGain: number,
    filterFreq: number,
  ): void {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(target);
    noise.start(startTime);
    noise.stop(startTime + duration + 0.01);
  }

  public dispose(): void {
    this.stopBgm();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const chiptuneAudio = new ChiptuneAudioEngine();
