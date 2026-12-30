/**
 * 圍桌小屋 v3.5 - 小提琴 × 鋼琴分階段程序化配樂與音效引擎（Web Audio API）
 * 不依賴任何外部 MP3 檔案：
 *  - lobby / explore：輕快好奇的鋼琴琶音 + 撥弦小提琴（116 BPM）
 *  - haunt：緊張急促的小調拉弦小提琴（含揉弦 Vibrato）+ 低音鋼琴強和弦（140 BPM）
 *  - ended：勝利號角／戲劇性結算和弦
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
      this.bgmMode = null; // 'lobby' | 'explore' | 'haunt' | 'ended'
      this.step = 0;
      this.unlocked = false;
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.65;
      this.master.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.28;
      this.bgmGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.7;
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
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.65, this.ctx.currentTime, 0.05);
      }
      return this.muted;
    }

    toggleMute() {
      this.unlock();
      return this.setMuted(!this.muted);
    }

    // 基礎波形音
    playTone(freq, dur, type = 'triangle', gainVal = 0.2, dest = null, delay = 0) {
      if (!this.ctx || !this.unlocked || this.muted) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gainVal, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(dest || this.sfxGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    // 🎹 鋼琴合成（基頻 triangle + 泛音 sine + 溫暖低通濾波 + 敲擊起音）
    playPiano(freq, dur = 0.45, gainVal = 0.16, delay = 0) {
      if (!this.ctx || !this.unlocked || this.muted) return;
      const t = this.ctx.currentTime + delay;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(3400, freq * 5), t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(500, freq * 1.8), t + dur);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainVal, t + 0.01);
      g.gain.exponentialRampToValueAtTime(gainVal * 0.45, t + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq * 2, t);
      const o2g = this.ctx.createGain();
      o2g.gain.value = 0.3;

      o1.connect(filter);
      o2.connect(o2g);
      o2g.connect(filter);
      filter.connect(g);
      g.connect(this.bgmGain);

      o1.start(t);
      o2.start(t);
      o1.stop(t + dur + 0.03);
      o2.stop(t + dur + 0.03);
    }

    // 🎻 拉弦小提琴合成（sawtooth + 共振帶通/低通 + 5.6Hz 揉弦 Vibrato）
    playViolin(freq, dur = 0.45, gainVal = 0.13, delay = 0, pizz = false) {
      if (!this.ctx || !this.unlocked || this.muted) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      osc.type = pizz ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(Math.min(2600, freq * 2.2), t);
      filter.Q.value = pizz ? 1.8 : 1.1;

      const g = this.ctx.createGain();
      if (pizz) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(gainVal, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dur, 0.2));
      } else {
        // 弓弦揉弦 LFO
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.value = 5.6;
        lfoGain.gain.value = freq * 0.012;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(t);
        lfo.stop(t + dur + 0.04);

        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(gainVal, t + 0.075);
        g.gain.setValueAtTime(gainVal * 0.88, t + Math.max(0.08, dur - 0.1));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      }

      osc.connect(filter);
      filter.connect(g);
      g.connect(this.bgmGain);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    }

    // 輕巧齒輪節拍
    playTick(high = false) {
      this.playTone(high ? 1040 : 680, 0.032, 'square', 0.04, this.bgmGain);
    }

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

      // 探索／大廳：116 BPM，輕快神秘圓舞感（A 小調／C 大調交替）
      const exploreChords = [
        [220.0, 261.63, 329.63], // Am
        [174.61, 220.0, 261.63], // F
        [196.0, 246.94, 293.66], // G
        [164.81, 246.94, 329.63] // Em
      ];
      const exploreViolin = [
        659.25, 0, 587.33, 523.25, 659.25, 0, 783.99, 659.25,
        523.25, 0, 440.0, 523.25, 587.33, 0, 493.88, 0
      ];

      // 作祟階段：140 BPM，D 小調戲劇性弦樂 + 急促低音鋼琴
      const hauntBass = [146.83, 146.83, 174.61, 164.81, 138.59, 146.83, 220.0, 155.56];
      const hauntViolin = [
        587.33, 587.33, 698.46, 659.25, 554.37, 587.33, 880.0, 622.25,
        587.33, 523.25, 440.0, 466.16, 440.0, 554.37, 587.33, 0
      ];

      if (this.bgmMode === 'ended') {
        [261.63, 329.63, 392.0, 523.25].forEach((f, idx) => {
          this.playPiano(f, 0.9, 0.16, idx * 0.12);
          this.playViolin(f * 2, 1.1, 0.1, idx * 0.12);
        });
        return;
      }

      const intervalMs = this.bgmMode === 'haunt' ? 214 : 258; // 140 BPM / 116 BPM 八分音符感

      this.bgmTimer = setInterval(() => {
        if (!this.ctx || !this.unlocked || this.muted) return;
        const i = this.step++;

        if (this.bgmMode === 'haunt') {
          this.playTick(i % 2 === 0);
          const bFreq = hauntBass[i % hauntBass.length];
          this.playPiano(bFreq, 0.22, 0.17);
          if (i % 2 === 0) this.playPiano(bFreq * 1.5, 0.18, 0.11);
          const vFreq = hauntViolin[i % hauntViolin.length];
          if (vFreq > 0) this.playViolin(vFreq, 0.28, 0.15, 0, false);
        } else if (this.bgmMode === 'explore') {
          const chord = exploreChords[Math.floor(i / 4) % exploreChords.length];
          const arp = chord[i % chord.length];
          this.playPiano(arp, 0.34, 0.14);
          if (i % 4 === 0) this.playPiano(chord[0] / 2, 0.65, 0.13);
          const vFreq = exploreViolin[i % exploreViolin.length];
          if (vFreq > 0) this.playViolin(vFreq, 0.22, 0.14, 0, true); // 輕快撥弦小提琴
        } else {
          // lobby：溫柔明亮鋼琴琶音 + 柔和拉弦點綴
          const chord = exploreChords[Math.floor(i / 4) % exploreChords.length];
          this.playPiano(chord[i % chord.length], 0.4, 0.11);
          if (i % 8 === 0) this.playViolin(chord[2] * 2, 0.9, 0.08, 0, false);
        }
      }, intervalMs);
    }

    // SFX 音效組
    playClick() {
      this.unlock();
      this.playTone(580, 0.055, 'triangle', 0.16);
    }

    playRotate() {
      this.unlock();
      this.playTone(360, 0.05, 'square', 0.11);
      this.playTone(540, 0.065, 'square', 0.09, null, 0.045);
    }

    playDoorOpen() {
      this.unlock();
      this.playTone(185, 0.12, 'sawtooth', 0.11);
      this.playPiano(329.63, 0.26, 0.16, 0.07);
    }

    playDice() {
      this.unlock();
      for (let i = 0; i < 6; i++) {
        const f = 320 + Math.random() * 520;
        this.playTone(f, 0.042, 'square', 0.08, null, i * 0.042);
      }
      this.playPiano(659.25, 0.18, 0.17, 0.26);
    }

    playCard(type) {
      this.unlock();
      if (type === 'omen') {
        this.playViolin(220, 0.55, 0.18, 0, false);
        this.playPiano(207.65, 0.6, 0.17, 0.12);
      } else if (type === 'item') {
        this.playPiano(523.25, 0.2, 0.16, 0);
        this.playPiano(659.25, 0.22, 0.16, 0.09);
        this.playViolin(783.99, 0.35, 0.15, 0.18, false);
      } else {
        this.playPiano(392.0, 0.2, 0.15, 0);
        this.playViolin(440.0, 0.28, 0.14, 0.1, true);
      }
    }

    playHauntAlarm() {
      this.unlock();
      [146.83, 174.61, 220].forEach((f, idx) => {
        this.playViolin(f * 2, 1.0, 0.16, idx * 0.08, false);
        this.playPiano(f, 0.9, 0.18, idx * 0.08);
      });
    }
  }

  window.WeizhuoAudio = new SteampunkAudio();
})();
