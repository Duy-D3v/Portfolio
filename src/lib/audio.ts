/**
 * Muted-by-default Web Audio API micro-SFX & Hold-to-Pulse warm chord swell.
 * Routed through a soft DynamicsCompressorNode + 5.2kHz lowpass filter.
 */
class TwilightAudioEngine {
  private ctx: AudioContext | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private sfxFilter: BiquadFilterNode | null = null;
  private muted = true;
  private lastHoverAt = 0;

  private activePad: {
    oscs: OscillatorNode[];
    gain: GainNode;
  } | null = null;

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopHoldSwell();
    } else {
      this.ensureContext();
    }
    if (this.masterGain && this.ctx) {
      const target = nextMuted ? 0.0001 : 0.16;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.035);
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

      const ctx = new AudioCtor();
      const now = ctx.currentTime;

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-6, now);
      comp.knee.setValueAtTime(12, now);
      comp.ratio.setValueAtTime(4, now);
      comp.attack.setValueAtTime(0.005, now);
      comp.release.setValueAtTime(0.15, now);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.muted ? 0.0001 : 0.16, now);

      const sfxFilter = ctx.createBiquadFilter();
      sfxFilter.type = "lowpass";
      sfxFilter.frequency.setValueAtTime(5200, now);
      sfxFilter.Q.setValueAtTime(0.65, now);

      sfxFilter.connect(comp);
      comp.connect(masterGain);
      masterGain.connect(ctx.destination);

      this.ctx = ctx;
      this.comp = comp;
      this.masterGain = masterGain;
      this.sfxFilter = sfxFilter;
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
    if (!ctx || !this.sfxFilter) return;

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
    env.connect(this.sfxFilter);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playHover(): void {
    if (this.muted) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 90) return;
    this.lastHoverAt = now;
    this.triggerTone(880, 1174.66, 0.055, 0.14, "sine");
  }

  playClick(): void {
    if (this.muted) return;
    this.triggerTone(587.33, 440, 0.08, 0.22, "triangle");
  }

  playConciergeRespond(): void {
    if (this.muted) return;
    this.triggerTone(587.33, 739.99, 0.16, 0.2, "sine");
    window.setTimeout(() => {
      if (!this.muted) {
        this.triggerTone(880, 1174.66, 0.24, 0.16, "sine");
      }
    }, 70);
  }

  startHoldSwell(): void {
    if (this.muted || this.activePad) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxFilter) return;

    const now = ctx.currentTime;
    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.18, now + 0.9);
    padGain.connect(this.sfxFilter);

    // Warm Dmaj9 chord voicing (D3, A3, E4, F#4)
    const freqs = [146.83, 220.0, 329.63, 369.99];
    const oscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now);
      osc.connect(padGain);
      osc.start(now);
      return osc;
    });

    this.activePad = { oscs, gain: padGain };
  }

  stopHoldSwell(): void {
    if (!this.activePad || !this.ctx) return;
    const pad = this.activePad;
    this.activePad = null;

    const now = this.ctx.currentTime;
    try {
      pad.gain.gain.cancelScheduledValues(now);
      pad.gain.gain.setValueAtTime(Math.max(0.0001, pad.gain.gain.value), now);
      pad.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      pad.oscs.forEach((osc) => {
        osc.stop(now + 0.48);
      });
    } catch {
      // Ignore already-stopped oscillator cleanup errors
    }
  }
}

export const audioEngine = new TwilightAudioEngine();
