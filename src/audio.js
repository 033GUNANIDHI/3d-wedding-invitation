// Pure Web Audio API ambient wedding soundscape (zero external audio files)
export class WeddingAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
    this.droneNodes = [];
    this.pendingTimers = [];
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0;
    this.master.connect(this.ctx.destination);

    // Warm tanpura-inspired drone (C3, G3, C4 gentle detuned sines + low-pass)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 460;
    filter.connect(this.master);

    const freqs = [130.81, 196.0, 261.63, 262.1];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      gain.gain.value = idx === 0 ? 0.14 : idx === 1 ? 0.09 : 0.04;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      this.droneNodes.push(osc);
    });
  }

  clearPendingTimers() {
    while (this.pendingTimers.length > 0) {
      clearTimeout(this.pendingTimers.pop());
    }
  }

  async toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(this.enabled ? 0.35 : 0.0, now + 0.55);
    if (this.enabled) {
      this.playChime(523.25, 0.25);
    } else {
      this.clearPendingTimers();
    }
    return this.enabled;
  }

  playChime(freq = 659.25, volume = 0.18) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const partials = [1, 2.02, 2.98];
    partials.forEach((ratio, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * ratio;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume / (i + 1.4), now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8 - i * 0.5);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + 3.0);
    });
  }

  playCelebration() {
    if (!this.enabled || !this.ctx) return;
    this.clearPendingTimers();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const id = setTimeout(() => this.playChime(f, 0.2), i * 140);
      this.pendingTimers.push(id);
    });
  }

  dispose() {
    this.clearPendingTimers();
    this.droneNodes.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    });
    this.droneNodes = [];
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
