/**
 * 圍桌小屋 (weizhuo-cabin) v5.0 — Pure Web Audio API Grand Symphonic Orchestra
 * Zero external MP3 files. Full 5-section Strings + Brass + Timpani + Cymbal Swell + 2.4s Concert Hall Reverb.
 */
(function () {
  'use strict';

  const NOTE_FREQ = {
    F1: 43.65, G1: 49.00, Ab1: 51.91, A1: 55.00, Bb1: 58.27, B1: 61.74,
    C2: 65.41, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.00, Ab2: 103.83, A2: 110.00, Bb2: 116.54, B2: 123.47,
    C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
    C6: 1046.50, D6: 1174.66, G5: 783.99
  };

  const STRING_SECTIONS = {
    violin1:    { pan: -0.45, detunes: [-10, -2, 4, 11], gain: 0.13, reverb: 0.34, hp: 220, body: 520, bg: 3.5, lp: 5600, vib: 5.6, depth: 9 },
    violin2:    { pan: -0.18, detunes: [-11, -3, 3, 9],  gain: 0.11, reverb: 0.34, hp: 190, body: 460, bg: 3.0, lp: 4800, vib: 5.2, depth: 8 },
    viola:      { pan:  0.18, detunes: [-9, -3, 4, 10],  gain: 0.12, reverb: 0.36, hp: 130, body: 340, bg: 4.0, lp: 3800, vib: 4.9, depth: 10 },
    cello:      { pan:  0.42, detunes: [-8, -2, 3, 8],   gain: 0.15, reverb: 0.34, hp: 65,  body: 210, bg: 4.5, lp: 3000, vib: 4.6, depth: 11 },
    contrabass: { pan:  0.60, detunes: [-6, 0, 6],       gain: 0.19, reverb: 0.25, hp: 30,  body: 110, bg: 5.5, lp: 1300, vib: 4.0, depth: 3 }
  };

  class SymphonicAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.bgmGain = null;
      this.sfxGain = null;
      this.reverbBus = null;
      this.reverbNode = null;
      this.compressor = null;
      this.noiseBuffer = null;
      this.muted = localStorage.getItem('weizhuo_muted') === '1';
      this.bgmTimer = null;
      this.bgmMode = null;
      this.bar = 0;
      this.nextTime = 0;
      this.unlocked = false;
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 16;
      this.compressor.ratio.value = 4.2;
      this.compressor.attack.value = 0.008;
      this.compressor.release.value = 0.22;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0.0001 : 0.72;
      this.compressor.connect(this.master);
      this.master.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.62;
      this.bgmGain.connect(this.compressor);

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this._createConcertHallIR(2.4);
      this.reverbBus = this.ctx.createGain();
      this.reverbBus.gain.value = 0.50;
      this.reverbBus.connect(this.reverbNode);
      this.reverbNode.connect(this.compressor);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.78;
      this.sfxGain.connect(this.master);

      this.noiseBuffer = this._createNoiseBuffer(3.0);
    }

    _createConcertHallIR(dur = 2.4) {
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * dur);
      const buf = this.ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        let lp = 0;
        const pre = Math.floor(sr * 0.016);
        for (let i = pre; i < len; i++) {
          const t = (i - pre) / (len - pre);
          const env = Math.pow(1 - t, 2.8);
          const w = Math.random() * 2 - 1;
          lp += (0.08 + 0.32 * (1 - t)) * (w - lp);
          d[i] = lp * env * 0.28;
        }
      }
      return buf;
    }

    _createNoiseBuffer(sec = 3.0) {
      const len = Math.floor(this.ctx.sampleRate * sec);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return buf;
    }

    _route(node, panVal, revSend) {
      const pan = this.ctx.createStereoPanner();
      pan.pan.value = panVal;
      const send = this.ctx.createGain();
      send.gain.value = revSend;
      node.connect(pan);
      pan.connect(this.bgmGain);
      pan.connect(send);
      send.connect(this.reverbBus);
    }

    unlock() {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = true;
    }

    setMuted(m) {
      this.muted = Boolean(m);
      localStorage.setItem('weizhuo_muted', this.muted ? '1' : '0');
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0.0001 : 0.72, this.ctx.currentTime, 0.04);
      }
    }

    toggleMute() { this.setMuted(!this.muted); return this.muted; }

    playString(section, note, t, dur, vel = 0.8, atk = 0.20) {
      const spec = STRING_SECTIONS[section];
      const freq = typeof note === 'number' ? note : NOTE_FREQ[note];
      if (!spec || !freq || !this.ctx) return;
      const ctx = this.ctx;
      const env = ctx.createGain();
      const peak = Math.max(0.0002, spec.gain * vel);
      const rel = Math.min(0.55, Math.max(0.22, dur * 0.32));
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(peak, t + atk);
      env.gain.setValueAtTime(Math.max(0.0001, peak * 0.85), t + Math.max(atk + 0.02, dur));
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel);

      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = spec.hp;
      const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = spec.body; body.gain.value = spec.bg; body.Q.value = 1.5;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = spec.lp;
      hp.connect(body); body.connect(lp); lp.connect(env);
      this._route(env, spec.pan, spec.reverb);

      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      lfo.type = 'sine'; lfo.frequency.value = spec.vib;
      lfoG.gain.setValueAtTime(0, t);
      lfoG.gain.linearRampToValueAtTime(spec.depth, t + Math.min(0.45, dur * 0.6));
      lfo.connect(lfoG);

      const stopAt = t + dur + rel + 0.06;
      lfo.start(t); lfo.stop(stopAt);
      for (const det of spec.detunes) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(freq, t); osc.detune.value = det;
        const g = ctx.createGain(); g.gain.value = 1 / spec.detunes.length;
        lfoG.connect(osc.detune);
        osc.connect(g); g.connect(hp);
        osc.start(t); osc.stop(stopAt);
      }
    }

    playBrass(type, note, t, dur, vel = 0.85) {
      const freq = typeof note === 'number' ? note : NOTE_FREQ[note];
      if (!freq || !this.ctx) return;
      const isHorn = type === 'horn';
      const ctx = this.ctx;
      const env = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.Q.value = isHorn ? 2.0 : 1.4;
      const atk = isHorn ? 0.09 : 0.04;
      const rel = 0.36;
      lp.frequency.setValueAtTime(isHorn ? 260 : 380, t);
      lp.frequency.exponentialRampToValueAtTime(isHorn ? 2100 : 4200, t + atk + 0.06);
      lp.frequency.exponentialRampToValueAtTime(isHorn ? 950 : 1800, t + Math.max(atk + 0.15, dur * 0.72));

      const peak = Math.max(0.0002, (isHorn ? 0.19 : 0.16) * vel);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(peak, t + atk);
      env.gain.setValueAtTime(Math.max(0.0001, peak * 0.82), t + Math.max(atk + 0.02, dur));
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel);
      lp.connect(env);
      this._route(env, isHorn ? -0.35 : 0.32, 0.40);

      const detunes = isHorn ? [-6, 1, 7] : [-8, 0, 8];
      const stopAt = t + dur + rel + 0.06;
      for (const det of detunes) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq * 0.992, t);
        osc.frequency.exponentialRampToValueAtTime(freq, t + 0.05);
        osc.detune.value = det;
        const g = ctx.createGain(); g.gain.value = 1 / detunes.length;
        osc.connect(g); g.connect(lp);
        osc.start(t); osc.stop(stopAt);
      }
    }

    playTimpani(note, t, vel = 0.95) {
      const freq = typeof note === 'number' ? note : NOTE_FREQ[note];
      if (!freq || !this.ctx) return;
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.48, t);
      osc.frequency.exponentialRampToValueAtTime(freq, t + 0.075);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.50 * vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
      osc.connect(g);
      this._route(g, -0.10, 0.42);
      osc.start(t); osc.stop(t + 1.35);
    }

    playCymbalSwell(t, swell = 1.6, tail = 1.2, vel = 0.70) {
      if (!this.ctx || !this.noiseBuffer) return;
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer; src.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3200;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.24 * vel, t + swell);
      env.gain.exponentialRampToValueAtTime(0.0001, t + swell + tail);
      src.connect(hp); hp.connect(env);
      this._route(env, 0.12, 0.52);
      src.start(t); src.stop(t + swell + tail + 0.08);
    }

    setBgmMode(mode) {
      const normalized = mode === 'lobby' ? 'explore' : mode;
      if (this.bgmMode === normalized && normalized !== 'ended') return;
      this.bgmMode = normalized;
      if (!this.unlocked) return;
      this.init();
      if (!this.ctx) return;
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
      this.bar = 0;
      const now = this.ctx.currentTime;
      if (normalized === 'ended') {
        this._playVictoryFanfare(now + 0.05);
        return;
      }
      const bpm = normalized === 'haunt' ? 142 : 108;
      const barDur = (60 / bpm) * 4;
      this.nextTime = now + 0.08;
      if (normalized === 'haunt') {
        this.playCymbalSwell(now, 0.85, 1.0, 0.85);
        this.playTimpani('C2', now + 0.04, 1.0);
      }
      this.bgmTimer = setInterval(() => {
        if (!this.ctx || !this.unlocked || this.muted) return;
        while (this.nextTime < this.ctx.currentTime + 0.22) {
          if (this.bgmMode === 'haunt') this._scheduleHauntBar(this.bar, this.nextTime, barDur);
          else this._scheduleExploreBar(this.bar, this.nextTime, barDur);
          this.nextTime += barDur;
          this.bar++;
        }
      }, 60);
    }

    _scheduleExploreBar(bar, t, barDur) {
      const beat = barDur / 4;
      const prog = [
        { bass: 'G2', cello: 'D3', viola: 'B3', v2: 'D4', v1: ['G4', 'A4', 'B4', 'D5'], horn: 'D4' },
        { bass: 'E2', cello: 'B2', viola: 'G3', v2: 'E4', v1: ['B4', 'A4', 'G4', 'E4'], horn: 'B3' },
        { bass: 'C2', cello: 'G2', viola: 'E3', v2: 'C4', v1: ['G4', 'E4', 'C5', 'B4'], horn: 'G3' },
        { bass: 'D2', cello: 'A2', viola: 'Fs3', v2: 'D4', v1: ['A4', 'Fs4', 'G4', 'A4'], horn: 'A3' }
      ];
      const ch = prog[bar % prog.length];
      this.playString('contrabass', ch.bass, t, barDur * 0.96, 0.65, 0.30);
      this.playString('cello', ch.cello, t, barDur * 0.96, 0.72, 0.26);
      this.playString('viola', ch.viola, t, barDur * 0.92, 0.60, 0.25);
      this.playString('violin2', ch.v2, t, barDur * 0.92, 0.58, 0.26);
      this.playBrass('horn', ch.horn, t + beat * 0.4, beat * 2.8, 0.38);
      ch.v1.forEach((n, i) => this.playString('violin1', n, t + i * beat, beat * 0.92, i === 0 ? 0.78 : 0.64, 0.14));
      if (bar % 4 === 0) this.playTimpani('G2', t, 0.34);
    }

    _scheduleHauntBar(bar, t, barDur) {
      const beat = barDur / 4;
      const prog = [
        { bass: 'C2', timp: 'C2', v1: 'Eb5', v2: 'G4', viola: 'C4', horn: 'C4', bone: 'G2' },
        { bass: 'Ab1', timp: 'Ab1', v1: 'C5', v2: 'Eb4', viola: 'Ab3', horn: 'Eb4', bone: 'Ab2' },
        { bass: 'F1', timp: 'F1', v1: 'Ab4', v2: 'C4', viola: 'F3', horn: 'C4', bone: 'F2' },
        { bass: 'G1', timp: 'G1', v1: 'B4', v2: 'D4', viola: 'G3', horn: 'D4', bone: 'G2' }
      ];
      const ch = prog[bar % prog.length];
      for (let i = 0; i < 4; i++) {
        const subT = t + i * beat;
        const acc = i === 0 ? 0.92 : 0.68;
        this.playString('contrabass', ch.bass, subT, beat * 0.78, acc, 0.04);
        this.playString('cello', ch.viola, subT, beat * 0.76, acc * 0.88, 0.04);
      }
      this.playString('violin1', ch.v1, t, barDur * 0.92, 0.84, 0.12);
      this.playString('violin2', ch.v2, t, barDur * 0.92, 0.72, 0.14);
      this.playTimpani(ch.timp, t, 0.95);
      this.playTimpani(ch.timp, t + beat * 2.5, 0.82);
      this.playBrass('horn', ch.horn, t, beat * 0.85, 0.92);
      this.playBrass('trombone', ch.bone, t, beat * 0.85, 0.95);
      if (bar % 4 === 3) this.playCymbalSwell(t + beat, beat * 2.4, 1.2, 0.85);
    }

    _playVictoryFanfare(t) {
      this.playCymbalSwell(t, 0.9, 2.0, 0.90);
      this.playTimpani('G2', t, 0.92);
      this.playBrass('horn', 'G3', t, 0.34, 0.88);
      this.playBrass('horn', 'D4', t + 0.32, 0.34, 0.92);
      this.playBrass('trombone', 'G2', t + 0.64, 2.2, 0.95);
      this.playBrass('horn', 'G4', t + 0.64, 2.2, 0.92);
      this.playString('contrabass', 'G2', t + 0.64, 2.4, 0.92, 0.14);
      this.playString('cello', 'D3', t + 0.64, 2.4, 0.90, 0.16);
      this.playString('viola', 'B3', t + 0.64, 2.4, 0.86, 0.18);
      this.playString('violin1', 'G5', t + 0.64, 2.4, 0.95, 0.16);
      this.playTimpani('G2', t + 0.66, 0.98);
    }

    // Backwards-compatible SFX methods
    playClick() { this._sfxTone(520, 0.06, 'triangle', 0.12); }
    playMove() { this._sfxTone(240, 0.09, 'sine', 0.14); }
    playCard() { this._sfxTone(660, 0.12, 'triangle', 0.15); }
    playDice() { this._sfxTone(420, 0.07, 'square', 0.10); setTimeout(() => this._sfxTone(560, 0.08, 'square', 0.10), 65); }
    playHauntAlarm() { this.init(); if (this.ctx) { this.playTimpani('C2', this.ctx.currentTime, 1.0); this.playBrass('trombone', 'G2', this.ctx.currentTime + 0.04, 1.4, 0.95); } }
    _sfxTone(f, d, type, vol) {
      if (this.muted || !this.unlocked) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(this.sfxGain);
      o.start(t); o.stop(t + d + 0.02);
    }
  }

  window.SteampunkAudio = new SymphonicAudio();
  window.WeizhuoAudio = window.SteampunkAudio;
})();
