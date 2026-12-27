/**
 * كورة في الأوت: Sound effects for the motion layer (synthesized, no audio files)
 * Exposes window.KSFX. Browsers allow sound only after the visitor's first tap, so
 * everything before it is silent. Effects also stay silent while the theme song plays,
 * and the 🔊 button on the pitch mutes them together with the referee whistle.
 */
(function () {
  'use strict';

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const VOLUME = 0.55; // overall loudness, 0 to 1
  const MUTE_KEY = 'korafielout_whistle_muted';

  /* ------------------------------------------------------------ Building blocks */

  const noiseCache = new WeakMap();
  function noiseBuffer(ctx) {
    let buffer = noiseCache.get(ctx);
    if (!buffer) {
      buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
      noiseCache.set(ctx, buffer);
    }
    return buffer;
  }

  /** Quick rise, then a natural fade. */
  function envelope(ctx, out, t, attack, length, peak) {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    gain.connect(out);
    return gain;
  }

  function tone(ctx, out, t, o) {
    const osc = ctx.createOscillator();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.from, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || o.length));
    osc.connect(envelope(ctx, out, t, o.attack || 0.004, o.length, o.peak));
    osc.start(t);
    osc.stop(t + o.length + 0.02);
  }

  function noise(ctx, out, t, o) {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer(ctx);
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = o.filter || 'bandpass';
    filter.Q.value = o.q || 0.8;
    filter.frequency.setValueAtTime(o.from, t);
    if (o.to) filter.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || o.length));
    source.connect(filter);
    filter.connect(envelope(ctx, out, t, o.attack || 0.003, o.length, o.peak));
    source.start(t, Math.random());
    source.stop(t + o.length + 0.02);
  }

  /* -------------------------------------------------------------------- Effects */

  const EFFECTS = {
    // A boot meets the ball
    kick: function (ctx, out, t) {
      tone(ctx, out, t, { type: 'triangle', from: 230, to: 62, glide: 0.09, length: 0.26, peak: 0.85 });
      noise(ctx, out, t, { from: 1700, to: 500, length: 0.06, peak: 0.6 });
    },
    // Intro: the ball slams into the screen 0.6s after the kick, and the stands react
    smash: function (ctx, out, t) {
      noise(ctx, out, t + 0.12, { from: 420, to: 2600, length: 0.5, attack: 0.44, peak: 0.4, q: 1.2 });
      tone(ctx, out, t + 0.6, { type: 'triangle', from: 260, to: 48, length: 0.42, peak: 0.9 });
      noise(ctx, out, t + 0.6, { filter: 'lowpass', from: 5200, to: 500, length: 0.24, peak: 0.6 });
      noise(ctx, out, t + 0.66, { from: 900, to: 520, length: 1.1, attack: 0.16, peak: 0.42, q: 0.8 });
    },
    // Cards of one line landing on the grass; same timing as dropIn() in fx.js
    land: function (ctx, out, t, o) {
      const count = Math.min(5, o.count || 1);
      for (let i = 0; i < count; i += 1) {
        const at = t + 0.3 + i * 0.095;
        tone(ctx, out, at, { type: 'triangle', from: 175 + i * 16, to: 78, length: 0.13, peak: 0.42 });
        noise(ctx, out, at, { filter: 'lowpass', from: 1500, to: 350, length: 0.07, peak: 0.3 });
      }
    },
    // Players run to their new places: quick light steps
    run: function (ctx, out, t) {
      for (let i = 0; i < 7; i += 1) {
        noise(ctx, out, t + i * 0.082, { from: i % 2 ? 950 : 720, length: 0.05, peak: 1.1 - i * 0.09, q: 0.9 });
      }
    },
    // The cover flies up, turns, and snaps open
    open: function (ctx, out, t) {
      noise(ctx, out, t, { from: 380, to: 2400, length: 0.42, attack: 0.24, peak: 0.55, q: 1.1 });
      noise(ctx, out, t + 0.52, { from: 2600, to: 900, length: 0.06, peak: 0.42 });
      tone(ctx, out, t + 0.52, { type: 'triangle', from: 260, to: 120, length: 0.1, peak: 0.34 });
    },
    // ...and flies back home
    close: function (ctx, out, t) {
      noise(ctx, out, t, { from: 2000, to: 340, length: 0.44, attack: 0.1, peak: 0.48, q: 1.1 });
      tone(ctx, out, t + 0.5, { type: 'triangle', from: 190, to: 95, length: 0.09, peak: 0.28 });
    },
    // Roulette and counter clicks; `step` 0 to 1 raises the pitch
    tick: function (ctx, out, t, o) {
      const step = o.step || 0;
      tone(ctx, out, t, { type: 'square', from: 520 + step * 520, length: 0.05, peak: 0.24 });
      noise(ctx, out, t, { from: 3200, length: 0.025, peak: 0.4 });
    },
    // Million club: the stamp hits, then the stands go up
    million: function (ctx, out, t) {
      const hit = t + 0.23;
      tone(ctx, out, hit, { type: 'triangle', from: 210, to: 58, length: 0.3, peak: 0.8 });
      noise(ctx, out, hit, { from: 1500, to: 400, length: 0.08, peak: 0.5 });
      noise(ctx, out, hit, { from: 620, to: 1050, glide: 0.5, length: 1.9, attack: 0.3, peak: 0.42, q: 0.7 });
      noise(ctx, out, hit + 0.08, { from: 1500, to: 2100, glide: 0.5, length: 1.6, attack: 0.35, peak: 0.16, q: 1.4 });
      [523, 659, 784].forEach(function (note, i) {
        tone(ctx, out, hit + 0.1 + i * 0.09, { type: 'triangle', from: note, length: i === 2 ? 0.5 : 0.16, peak: 0.24 });
      });
    }
  };

  /* ------------------------------------------------------------------- Playback */

  let ctx = null;
  let bus = null;
  let unlockedAt = 0;
  let pending = null; // an effect asked for by the very key press that unlocks sound
  const theme = document.getElementById('theme-audio');

  function isMuted() {
    try {
      return localStorage.getItem(MUTE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function unlock() {
    try {
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state !== 'running') ctx.resume().catch(function () {});
    } catch (_) {
      return;
    }
    unlockedAt = performance.now();
    if (pending && performance.now() - pending.at < 600) play(pending.name, pending.options);
    pending = null;
  }
  // Touch counts as permission when the finger lifts, not when it lands
  ['pointerup', 'click', 'keydown'].forEach(function (type) {
    window.addEventListener(type, unlock, { capture: true, passive: true });
  });

  function play(name, options) {
    if (!EFFECTS[name] || isMuted() || document.hidden || (theme && !theme.paused)) return;
    if (!ctx) {
      pending = { name: name, options: options, at: performance.now() };
      return;
    }
    // Still asleep long after a tap (a call came in, the phone was locked): wait for the next tap
    if (ctx.state !== 'running' && performance.now() - unlockedAt > 1000) return;
    try {
      if (!bus) {
        bus = ctx.createGain();
        bus.gain.value = VOLUME;
        bus.connect(ctx.destination);
      }
      EFFECTS[name](ctx, bus, ctx.currentTime + 0.005, options || {});
    } catch (_) {}
  }

  /** Cut whatever is still ringing. */
  function hush() {
    if (!bus) return;
    const old = bus;
    bus = null;
    old.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    setTimeout(function () { old.disconnect(); }, 250);
  }
  if (theme) theme.addEventListener('play', hush);

  window.KSFX = {
    play: play,
    hush: hush,
    effects: EFFECTS,
    /** The shared audio context, or null before the first tap. */
    context: function () { return ctx; }
  };
})();
