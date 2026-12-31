/**
 * Lightweight Web Audio API sound effects.
 * Strictly obeys Free4Talk Integration Guide:
 * When DISPLAY_MODE === 'MINIMIZED', ALL audio output is muted immediately.
 */
(function (global) {
  'use strict';

  class SoundManager {
    constructor() {
      this.ctx = null;
      this.userMuted = false;
      this.minimizedMuted = false;
    }

    setUserMuted(muted) {
      this.userMuted = Boolean(muted);
      if (this.isMuted()) this.stopAll();
    }

    setDisplayMode(mode) {
      this.minimizedMuted = mode === 'MINIMIZED';
      if (this.minimizedMuted) {
        this.stopAll();
      }
    }

    isMuted() {
      return this.userMuted || this.minimizedMuted;
    }

    stopAll() {
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
      if (global.speechSynthesis) {
        try {
          global.speechSynthesis.cancel();
        } catch (_) {}
      }
    }

    _ensureCtx() {
      if (this.isMuted()) return null;
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    _tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playPageTurn() {
      this._tone(520, 0.06, 'triangle', 0.05);
    }

    playCorrect() {
      this._tone(587.33, 0.12, 'sine', 0.09, 0);
      this._tone(880, 0.2, 'sine', 0.09, 0.09);
    }

    playWrong() {
      this._tone(240, 0.18, 'sawtooth', 0.05, 0);
      this._tone(190, 0.22, 'sawtooth', 0.05, 0.12);
    }

    playNotify() {
      this._tone(660, 0.1, 'sine', 0.06, 0);
    }

    playFinish() {
      this._tone(523.25, 0.14, 'sine', 0.08, 0);
      this._tone(659.25, 0.14, 'sine', 0.08, 0.11);
      this._tone(783.99, 0.14, 'sine', 0.08, 0.22);
      this._tone(1046.5, 0.3, 'sine', 0.09, 0.33);
    }
  }

  global.SoundManager = SoundManager;
})(window);
