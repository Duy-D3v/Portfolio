/**
 * Whisper-quiet Web Audio API micro-SFX synthesizer.
 * Muted by default and lazily initialized only after explicit unmute + gesture.
 */
class MicroAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private muted = true;
  private lastHoverAt = 0;

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (!nextMuted) {
      this.ensureContext();
    }
    if (this.masterGain && this.ctx) {
      const target = nextMuted ? 0.0001 : 0.075;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return null;
      this.ctx = new AudioCtor();
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 4200;
      this.filter.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0.0001 : 0.075;

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private triggerTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    peakGain: number,
    type: OscillatorType = "sine"
  ): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filter) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      now + duration
    );

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.filter);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playHover(): void {
    if (this.muted) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 90) return;
    this.lastHoverAt = now;
    this.triggerTone(980, 1240, 0.055, 0.16, "sine");
  }

  playClick(): void {
    if (this.muted) return;
    this.triggerTone(620, 440, 0.075, 0.24, "triangle");
  }

  playOrbRespond(): void {
    if (this.muted) return;
    this.triggerTone(523.25, 659.25, 0.16, 0.22, "sine");
    window.setTimeout(() => {
      if (!this.muted) {
        this.triggerTone(783.99, 1046.5, 0.22, 0.16, "sine");
      }
    }, 65);
  }
}

export const microAudio = new MicroAudioEngine();
