/**
 * 圍桌小屋 v1.0 - 蒸氣龐克程序化音效與背景音樂引擎（Web Audio API）
 * 不依賴任何外部 MP3 檔案，瀏覽器原生即時合成，體積小、零破圖/零缺檔。
 */
(function () {
  class SteampunkAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.bgmGain = null;
      this.sfxGain = null;
      this.muted = localStorage.getItem('weizhuo_muted') === '1';
      this.bgmTimer = null;
      this.bgmMode = null; // 'lobby' | 'explore' | 'haunt'
      this.step = 0;
      this.unlocked = false;
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.6;
      this.master.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.22;
      this.bgmGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.65;
      this.sfxGain.connect(this.master);
    }

    unlock() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = true;
      if (this.bgmMode && !this.bgmTimer) {
        this.startBgmLoop();
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      localStorage.setItem('weizhuo_muted', this.muted ? '1' : '0');
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.6, this.ctx.currentTime, 0.05);
      }
      return this.muted;
    }

    toggleMute() {
      this.unlock();
      return this.setMuted(!this.muted);
    }

    playTone(freq, dur, type = 'triangle', gainVal = 0.2, dest = null, delay = 0) {
      if (!this.ctx || !this.unlocked || this.muted) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gainVal, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(dest || this.sfxGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    // 齒輪咔噠聲
    playTick(high = false) {
      this.playTone(high ? 920 : 620, 0.045, 'square', 0.06, this.bgmGain);
    }

    // 背景音樂切換
    setBgmMode(mode) {
      if (this.bgmMode === mode) return;
      this.bgmMode = mode;
      this.step = 0;
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      if (this.unlocked && mode) {
        this.startBgmLoop();
      }
    }

    startBgmLoop() {
      if (this.bgmTimer) clearInterval(this.bgmTimer);
      const isHaunt = this.bgmMode === 'haunt';
      const intervalMs = isHaunt ? 310 : 480;

      // 輕巧八音盒 / 蒸氣龐克小調音階 (Hz)
      const exploreNotes = [293.66, 349.23, 440.0, 392.0, 329.63, 349.23, 440.0, 523.25];
      const lobbyNotes   = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23];
      const hauntNotes   = [146.83, 146.83, 174.61, 164.81, 138.59, 146.83, 196.0, 155.56];

      this.bgmTimer = setInterval(() => {
        if (!this.ctx || !this.unlocked || this.muted) return;
        const i = this.step++;
        if (this.bgmMode === 'haunt') {
          this.playTick(i % 2 === 0);
          const f = hauntNotes[i % hauntNotes.length];
          this.playTone(f, 0.24, 'sawtooth', 0.09, this.bgmGain);
          if (i % 4 === 0) this.playTone(f * 2, 0.18, 'triangle', 0.08, this.bgmGain);
        } else if (this.bgmMode === 'explore') {
          if (i % 2 === 0) this.playTick(i % 4 === 0);
          const f = exploreNotes[i % exploreNotes.length];
          this.playTone(f, 0.36, 'triangle', 0.12, this.bgmGain);
          if (i % 4 === 0) this.playTone(f / 2, 0.55, 'sine', 0.11, this.bgmGain);
        } else {
          const f = lobbyNotes[i % lobbyNotes.length];
          this.playTone(f, 0.42, 'sine', 0.09, this.bgmGain);
        }
      }, intervalMs);
    }

    // SFX 音效組
    playClick() {
      this.unlock();
      this.playTone(540, 0.06, 'triangle', 0.16);
    }

    playRotate() {
      this.unlock();
      this.playTone(360, 0.05, 'square', 0.12);
      this.playTone(520, 0.07, 'square', 0.1, null, 0.045);
    }

    playDoorOpen() {
      this.unlock();
      this.playTone(180, 0.14, 'sawtooth', 0.12);
      this.playTone(260, 0.18, 'triangle', 0.14, null, 0.08);
    }

    playDice() {
      this.unlock();
      for (let i = 0; i < 5; i++) {
        const f = 320 + Math.random() * 480;
        this.playTone(f, 0.045, 'square', 0.09, null, i * 0.045);
      }
      this.playTone(640, 0.14, 'triangle', 0.18, null, 0.24);
    }

    playCard(type) {
      this.unlock();
      if (type === 'omen') {
        this.playTone(220, 0.3, 'sawtooth', 0.14);
        this.playTone(207.65, 0.45, 'triangle', 0.16, null, 0.18);
      } else if (type === 'item') {
        this.playTone(523.25, 0.12, 'triangle', 0.16);
        this.playTone(659.25, 0.14, 'triangle', 0.18, null, 0.1);
        this.playTone(783.99, 0.22, 'triangle', 0.2, null, 0.2);
      } else {
        this.playTone(392.0, 0.14, 'triangle', 0.15);
        this.playTone(440.0, 0.18, 'triangle', 0.15, null, 0.1);
      }
    }

    playHauntAlarm() {
      this.unlock();
      [110, 146.83, 220].forEach((f, idx) => {
        this.playTone(f, 0.9, 'sawtooth', 0.18, null, idx * 0.08);
      });
      this.playTone(880, 0.5, 'square', 0.12, null, 0.35);
    }
  }

  window.WeizhuoAudio = new SteampunkAudio();
})();
