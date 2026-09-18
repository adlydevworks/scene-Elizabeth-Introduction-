/**
 * High-fidelity psychological thriller audio synthesis via Web Audio API.
 * Creates an immersive, tense executive office atmosphere:
 * - Subtle ambient room tone
 * - Clock tick every second (0:00 to 0:08)
 * - Low sub-bass cinematic psychological drone swelling at 0:02
 * - Crisp title card resonant strike at 0:04
 */

class CinematicSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.65;
  private isPlaying: boolean = false;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private noiseNode: AudioNode | null = null;
  private lastTriggeredSecond: number = -1;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public startAtmosphere() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isPlaying) return;
    this.isPlaying = true;

    try {
      // 1. Subtle low atmospheric drone (55Hz, sub-harmonic sine + filtered noise)
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(54, this.ctx.currentTime); // Low A

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();

      this.droneOsc = osc;
      this.droneGain = gain;

      // 2. Air / room tone using white noise buffer filtered very low
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, this.ctx.currentTime);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.015, this.ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      whiteNoise.start();

      this.noiseNode = whiteNoise;
    } catch {
      // Ignore audio synthesis errors on autoplay restrictions
    }
  }

  public stopAtmosphere() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    try {
      if (this.droneOsc) {
        this.droneOsc.stop();
        this.droneOsc.disconnect();
        this.droneOsc = null;
      }
      if (this.noiseNode && 'stop' in this.noiseNode) {
        (this.noiseNode as AudioBufferSourceNode).stop();
        this.noiseNode.disconnect();
        this.noiseNode = null;
      }
    } catch {
      // clean shutdown
    }
  }

  /**
   * Called on timeline tick (time in seconds: 0 to 8)
   */
  public onTimeUpdate(currentTime: number) {
    if (!this.isPlaying || !this.ctx || !this.masterGain || this.isMuted) return;

    const currentSecInt = Math.floor(currentTime);
    // Trigger clock tick on every discrete second boundary
    if (currentSecInt !== this.lastTriggeredSecond && currentSecInt >= 0 && currentSecInt <= 8) {
      this.playClockTick(currentSecInt);
      this.lastTriggeredSecond = currentSecInt;
    }

    // Dynamic drone swell during Elizabeth's gaze lock (approx 2.0s to 4.0s)
    if (this.droneGain && this.ctx) {
      if (currentTime >= 2.0 && currentTime < 4.0) {
        const progress = (currentTime - 2.0) / 2.0;
        const targetGain = 0.04 + 0.12 * Math.sin(progress * Math.PI);
        this.droneGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.1);
      } else if (currentTime >= 4.0) {
        this.droneGain.gain.setTargetAtTime(0.05, this.ctx.currentTime, 0.2);
      } else {
        this.droneGain.gain.setTargetAtTime(0.03, this.ctx.currentTime, 0.2);
      }
    }
  }

  /**
   * Subtle mechanical clock tick representing quiet executive authority
   */
  private playClockTick(sec: number) {
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Alternate pitch slightly like a grandfather/wall clock tick-tock
      const isTick = sec % 2 === 0;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isTick ? 880 : 740, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.045, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.045);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Audio fallback
    }
  }

  /**
   * Played when the typography "ELIZABETH / Director of JHDD" reveals at 4.0s
   */
  public playTitleRevealImpact() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      // Resonant metallic cinematic hit (subtle, formal, high authority)
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 1.2);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.3);

      // High glass chime harmonic
      const chime = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(1760, now);
      chime.frequency.exponentialRampToValueAtTime(880, now + 0.6);

      chimeGain.gain.setValueAtTime(0.03, now);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      chime.connect(chimeGain);
      chimeGain.connect(this.masterGain);
      chime.start(now);
      chime.stop(now + 0.65);
    } catch {
      // Audio fallback
    }
  }

  public reset() {
    this.lastTriggeredSecond = -1;
  }
}

export const soundEngine = new CinematicSoundEngine();
