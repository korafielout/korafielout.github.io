/**
 * كورة في الأوت: Motion layer (zero dependencies)
 * Exposes window.KFX for app.js. When motion is reduced or unsupported, KFX stays
 * undefined and app.js renders everything instantly, exactly as without this file.
 */
(function () {
  'use strict';

  const reduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !Element.prototype.animate || !('IntersectionObserver' in window)) return;

  const root = document.documentElement;
  const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

  /** Sound for a motion (sfx.js); silent when the file is missing, muted, or not allowed yet. */
  function sound(name, options) {
    if (window.KSFX) window.KSFX.play(name, options);
  }

  function inViewport(rect) {
    return rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  }

  /* ---------------------------------------------------------------- 1. Intro */

  const afterIntro = (function () {
    const overlay = document.getElementById('kfx-overlay');
    if (!overlay || !root.classList.contains('kfx-intro')) {
      return function (fn) { fn(); };
    }

    const WAIT = 5000; // no tap: the ball kicks itself, silently
    let done = false;
    let kickedAt = 0;
    const queue = [];

    function kick() {
      if (kickedAt) return;
      kickedAt = performance.now();
      root.classList.remove('kfx-await');
      sound('kick');
      sound('smash');
      setTimeout(finish, 2600);
    }

    function finish() {
      if (done) return;
      done = true;
      window.removeEventListener('keydown', kickOrSkip);
      overlay.remove();
      queue.splice(0).forEach(function (fn) { fn(); });
    }
    function skip() {
      root.classList.add('kfx-skip');
      setTimeout(finish, 180);
    }

    // The first tap kicks, a later one skips the rest (not the second half of a double tap)
    function kickOrSkip() {
      if (!kickedAt) kick();
      else if (performance.now() - kickedAt > 350) skip();
    }

    // pointerup, not pointerdown: that is when the browser starts allowing sound
    overlay.addEventListener('pointerup', kickOrSkip);
    overlay.addEventListener('wheel', kickOrSkip, { passive: true });
    window.addEventListener('keydown', kickOrSkip);
    setTimeout(kick, WAIT);
    overlay.addEventListener('animationend', function (event) {
      if (event.target === overlay) finish();
    });

    return function (fn) {
      if (done) fn();
      else queue.push(fn);
    };
  })();

  /* ---------------------------------------------------------------- 2. Pitch */

  const CHALK_SVG =
    '<svg viewBox="0 0 680 1050" preserveAspectRatio="none" fill="none" stroke="#fff" stroke-opacity="0.52" stroke-width="4">' +
    '<g data-half="top">' +
    '<rect class="kfx-line" pathLength="1" x="4" y="4" width="672" height="1042" rx="8"/>' +
    '<rect class="kfx-line" pathLength="1" x="138" y="4" width="404" height="165"/>' +
    '<rect class="kfx-line" pathLength="1" x="248" y="4" width="184" height="58"/>' +
    '<path class="kfx-line" pathLength="1" d="M256 169 A92 92 0 0 0 424 169"/>' +
    '<circle class="kfx-dot" cx="340" cy="112" r="5" fill="#fff" fill-opacity="0.75"/>' +
    '</g><g data-half="mid">' +
    '<path class="kfx-line" pathLength="1" d="M4 525 H676"/>' +
    '<circle class="kfx-line" pathLength="1" cx="340" cy="525" r="92"/>' +
    '<circle class="kfx-dot" cx="340" cy="525" r="6" fill="#fff" fill-opacity="0.75"/>' +
    '</g><g data-half="bottom">' +
    '<rect class="kfx-line" pathLength="1" x="138" y="881" width="404" height="165"/>' +
    '<rect class="kfx-line" pathLength="1" x="248" y="988" width="184" height="58"/>' +
    '<path class="kfx-line" pathLength="1" d="M256 881 A92 92 0 0 1 424 881"/>' +
    '<circle class="kfx-dot" cx="340" cy="938" r="5" fill="#fff" fill-opacity="0.75"/>' +
    '</g></svg>';

  // Which pitch row's entrance triggers which part of the chalk
  const CHALK_BY_ROW = { fwd: 'top', mid: 'mid', def: 'bottom' };
  const ROW_KEYS = ['fwd', 'mid', 'def', 'gk'];
  const enteredRows = {};
  let rowObserver = null;

  function dropIn(card, order) {
    const tilt = order % 2 ? 7 : -7;
    card.animate(
      [
        { opacity: 0, transform: 'translateY(-150px) scale(1.22) rotate(' + tilt + 'deg)', easing: 'cubic-bezier(0.5, 0, 0.8, 0.4)' },
        { opacity: 1, transform: 'translateY(0) scale(1.05, 0.93) rotate(0deg)', offset: 0.55, easing: 'ease-out' },
        { transform: 'translateY(-10px) scale(0.98, 1.03)', offset: 0.76, easing: 'ease-in' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 560, delay: order * 95, fill: 'backwards' }
    );
  }

  function runTo(card, dx, dy, order) {
    const lean = Math.max(-9, Math.min(9, dx / -22));
    card.animate(
      [
        { transform: 'translate(' + dx + 'px,' + dy + 'px)', easing: 'ease-in' },
        { transform: 'translate(' + dx * 0.72 + 'px,' + (dy * 0.72 - 12) + 'px) rotate(' + lean + 'deg)', offset: 0.28 },
        { transform: 'translate(' + dx * 0.42 + 'px,' + (dy * 0.42 + 3) + 'px) rotate(' + lean * 0.5 + 'deg)', offset: 0.5 },
        { transform: 'translate(' + dx * 0.14 + 'px,' + (dy * 0.14 - 9) + 'px) rotate(' + lean + 'deg)', offset: 0.74, easing: 'ease-out' },
        { transform: 'translate(' + dx * -0.02 + 'px,' + dy * -0.02 + 'px) rotate(' + lean * -0.3 + 'deg)', offset: 0.9 },
        { transform: 'none' }
      ],
      { duration: 680, delay: order * 22, fill: 'backwards' }
    );
  }

  /** Snapshot the cards on the pitch right before app.js rebuilds it. */
  function capturePitch(grid) {
    const pitch = grid.querySelector('.tactical-pitch');
    if (!pitch) return null;
    const cards = {};
    grid.querySelectorAll('.pitch-player-card').forEach(function (card) {
      cards[card.getAttribute('data-ep-id')] = {
        rect: card.getBoundingClientRect(),
        onPitch: pitch.contains(card),
        frame: card.querySelector('.poster-frame')
      };
    });
    const active = pitch.querySelector('.formation-btn.is-active');
    return { cards: cards, formation: active ? active.textContent : '' };
  }

  /** Animate the freshly built pitch: first arrival drops in, later changes run into place. */
  function enterPitch(grid, before) {
    if (rowObserver) rowObserver.disconnect();
    const pitch = grid.querySelector('.tactical-pitch');
    if (!pitch) return;

    const markings = pitch.querySelector('.tactical-pitch-markings');
    markings.classList.add('kfx-chalk');
    markings.innerHTML = CHALK_SVG;

    const active = pitch.querySelector('.formation-btn.is-active');
    if (before && active && before.formation !== active.textContent) {
      ROW_KEYS.forEach(function (key) { enteredRows[key] = true; });
    }

    rowObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const row = entry.target;
          rowObserver.unobserve(row);
          enteredRows[row.dataset.kfxRow] = true;
          row.classList.remove('kfx-wait');
          const landing = row.querySelectorAll('.pitch-player-card');
          landing.forEach(dropIn);
          sound('land', { count: landing.length });
          const half = markings.querySelector('[data-half="' + CHALK_BY_ROW[row.dataset.kfxRow] + '"]');
          if (half) half.classList.remove('kfx-undrawn');
        });
      },
      { threshold: 0.18 }
    );

    ROW_KEYS.forEach(function (key) {
      const row = pitch.querySelector('.pitch-row--' + key);
      if (!row || enteredRows[key]) return;
      row.dataset.kfxRow = key;
      row.classList.add('kfx-wait');
      const half = markings.querySelector('[data-half="' + CHALK_BY_ROW[key] + '"]');
      if (half) half.classList.add('kfx-undrawn');
      rowObserver.observe(row);
    });

    if (!before) return;

    // Reuse the already-decoded covers so nothing flickers, then measure, then animate
    const moves = [];
    const cards = Array.from(grid.querySelectorAll('.pitch-player-card'));
    cards.forEach(function (card) {
      const old = before.cards[card.getAttribute('data-ep-id')];
      const frame = card.querySelector('.poster-frame');
      if (old && old.frame && frame) frame.replaceWith(old.frame);
    });
    cards.forEach(function (card) {
      const old = before.cards[card.getAttribute('data-ep-id')];
      if (!old || card.closest('.kfx-wait')) return;
      const rect = card.getBoundingClientRect();
      const dx = old.rect.left + old.rect.width / 2 - (rect.left + rect.width / 2);
      const dy = old.rect.top - rect.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      if (!inViewport(rect) && !inViewport(old.rect)) return;
      moves.push({ card: card, dx: dx, dy: dy, swap: old.onPitch !== pitch.contains(card) });
    });
    moves.forEach(function (move, order) {
      if (move.swap) dropIn(move.card, 0);
      else runTo(move.card, move.dx, move.dy, order);
    });
    if (moves.some(function (move) { return !move.swap; })) sound('run');
    if (moves.some(function (move) { return move.swap; })) sound('land', { count: 1 });
  }

  /* ----------------------------------------------------- 3. Cover -> modal flip */

  let lastClicked = null;
  let flight = null; // { episode, img } while the watch modal is open
  document.addEventListener('click', function (event) { lastClicked = event.target; }, true);

  function findCover(episode, scope) {
    if (!episode.cover) return null;
    const card = scope && scope.closest ? scope.closest('.comic-card') : null;
    const pools = [card].concat(
      Array.from(document.querySelectorAll('[data-ep-id="' + episode.id + '"], [data-episode-id="' + episode.id + '"]'))
    );
    for (let i = 0; i < pools.length; i += 1) {
      const imgs = pools[i] ? pools[i].querySelectorAll('img:not(.poster-bg-blur)') : [];
      for (let j = 0; j < imgs.length; j += 1) {
        if (imgs[j].getAttribute('src') === episode.cover && inViewport(imgs[j].getBoundingClientRect())) {
          return imgs[j];
        }
      }
    }
    return null;
  }

  function releaseCover() {
    if (flight && flight.img) flight.img.style.visibility = '';
    flight = null;
  }

  function makeGhost(episode, from) {
    const ratio = from.width / from.height;
    const height = Math.min(window.innerHeight * 0.62, 480, (window.innerWidth * 0.86) / ratio);
    const width = height * ratio;
    const ghost = document.createElement('div');
    ghost.className = 'kfx-ghost';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.width = width + 'px';
    ghost.style.height = height + 'px';
    ghost.style.left = (window.innerWidth - width) / 2 + 'px';
    ghost.style.top = (window.innerHeight - height) / 2 + 'px';
    const img = document.createElement('img');
    img.src = episode.cover;
    img.alt = '';
    ghost.appendChild(img);
    document.body.appendChild(ghost);
    const dx = from.left + from.width / 2 - window.innerWidth / 2;
    const dy = from.top + from.height / 2 - window.innerHeight / 2;
    return {
      el: ghost,
      home:
        'translate(' + dx + 'px,' + dy + 'px) perspective(1100px) rotateY(0deg) scale(' + from.width / width + ')',
      edge: function (deg) {
        return 'translate(0px,0px) perspective(1100px) rotateY(' + deg + 'deg) scale(1)';
      }
    };
  }

  /** Call before the watch modal opens; returns a function to run once it is open. */
  function liftCover(episode) {
    releaseCover();
    const img = findCover(episode, lastClicked);
    lastClicked = null;
    const from = img ? img.getBoundingClientRect() : null;

    return function () {
      const modal = document.getElementById('watch-modal');
      const panel = modal && modal.querySelector('.modal-panel');
      if (!panel) return;
      flight = { episode: episode, img: img };
      modal.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });

      if (!from) {
        panel.animate(
          [{ transform: 'scale(0.8) rotate(-3deg)' }, { transform: 'none' }],
          { duration: 300, easing: EASE_OUT }
        );
        return;
      }

      img.style.visibility = 'hidden';
      sound('open');
      const ghost = makeGhost(episode, from);
      const out = ghost.el.animate(
        [
          { transform: ghost.home, easing: 'cubic-bezier(0.3, 0, 0.4, 1)' },
          { transform: ghost.edge(18), offset: 0.7, easing: 'ease-in' },
          { transform: ghost.edge(90) }
        ],
        { duration: 400, fill: 'forwards' }
      );
      out.onfinish = out.oncancel = function () { ghost.el.remove(); };
      panel.animate(
        [
          { transform: 'perspective(1100px) rotateY(-90deg) scale(0.92)' },
          { transform: 'perspective(1100px) rotateY(9deg) scale(1.02)', offset: 0.65 },
          { transform: 'perspective(1100px) rotateY(0deg) scale(1)' }
        ],
        { duration: 340, delay: 390, easing: 'ease-out', fill: 'backwards' }
      );
    };
  }

  /** Call right before a modal is hidden: the panel flips back and the cover flies home. */
  function returnCover(modal) {
    if (modal.id !== 'watch-modal' || !flight) return;
    const current = flight;
    const leaving = modal.cloneNode(true);
    leaving.classList.add('kfx-leaving');
    leaving.setAttribute('aria-hidden', 'true');
    leaving.removeAttribute('role');
    leaving.removeAttribute('aria-modal');
    leaving.removeAttribute('id');
    leaving.inert = true;
    leaving.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });

    // Next frame: the real modal is hidden, scrolling is back, positions are final
    requestAnimationFrame(function () {
      if (flight !== current) return;
      const other = document.querySelector('.modal-backdrop:not([hidden])');
      const img = current.img && current.img.isConnected ? current.img : findCover(current.episode, null);
      const to = img ? img.getBoundingClientRect() : null;
      if (other || !to || !inViewport(to)) {
        releaseCover();
        return;
      }

      document.body.appendChild(leaving);
      const panel = leaving.querySelector('.modal-panel');
      panel.animate(
        [{ transform: 'perspective(1100px) rotateY(0deg)' }, { transform: 'perspective(1100px) rotateY(-90deg) scale(0.92)' }],
        { duration: 150, easing: 'ease-in', fill: 'forwards' }
      );
      const fade = leaving.animate(
        [{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }],
        { duration: 360, fill: 'forwards' }
      );
      fade.onfinish = fade.oncancel = function () { leaving.remove(); };

      sound('close');
      const ghost = makeGhost(current.episode, to);
      const back = ghost.el.animate(
        [
          { transform: ghost.edge(90), easing: 'ease-out' },
          { transform: ghost.edge(18), offset: 0.3, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
          { transform: ghost.home }
        ],
        { duration: 400, delay: 140, fill: 'both' }
      );
      back.onfinish = back.oncancel = function () {
        ghost.el.remove();
        if (current.img) current.img.style.visibility = '';
        if (flight === current) flight = null;
      };
    });
  }

  /* --------------------------------------------------------- 4. Million club */

  const million = { state: 'idle', target: 0 };

  function throwConfetti(originRect) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.className = 'kfx-confetti';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    document.body.appendChild(canvas);
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#000';

    const colors = ['#ffbe0b', '#d91e36', '#f7efe2', '#ffbe0b', '#f5a623'];
    const x0 = originRect.left + originRect.width / 2;
    const y0 = originRect.top + 6;
    const bits = [];
    const count = width < 720 ? 80 : 130;
    for (let i = 0; i < count; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.3;
      const speed = 320 + Math.random() * 620;
      bits.push({
        x: x0, y: y0,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        w: 7 + Math.random() * 7, h: 5 + Math.random() * 6,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14,
        flip: Math.random() * 6, color: colors[i % colors.length]
      });
    }

    let last = performance.now();
    const start = last;
    function frame(now) {
      const dt = Math.min(0.034, Math.max(0, now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = Math.max(0, Math.min(1, (2900 - (now - start)) / 500));
      let alive = 0;
      bits.forEach(function (b) {
        const drag = Math.pow(0.16, dt);
        b.vx *= drag;
        b.vy = b.vy * drag + 620 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vr * dt;
        b.flip += 9 * dt;
        if (b.y > height + 20) return;
        alive += 1;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.scale(1, Math.cos(b.flip));
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      });
      if (alive && now - start < 2900) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  function celebrate(tile, chip) {
    sound('million');
    if (chip) {
      chip.hidden = false;
      chip.animate(
        [
          { opacity: 0, transform: 'translateX(50%) translateY(-34px) scale(3.4) rotate(-16deg)', easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' },
          { opacity: 1, transform: 'translateX(50%) scale(0.86) rotate(3deg)', offset: 0.5, easing: 'ease-out' },
          { transform: 'translateX(50%) scale(1.16) rotate(-3deg)', offset: 0.72 },
          { opacity: 1, transform: 'translateX(50%)' }
        ],
        { duration: 460 }
      );
    }
    setTimeout(function () {
      tile.animate(
        [
          { transform: 'none' },
          { transform: 'translateY(6px) scale(1.03, 0.94)' },
          { transform: 'translateY(-4px) scale(0.99, 1.03)' },
          { transform: 'none' }
        ],
        { duration: 300, easing: 'ease-out' }
      );
      throwConfetti(tile.getBoundingClientRect());
    }, 230);
  }

  /**
   * Runs the total up from zero once the tile is on screen, then celebrates.
   * Returns false when the show already happened, so app.js updates the number itself.
   */
  function millionRun(el, total, tile, chip) {
    million.target = total;
    if (million.state === 'done') return false;
    if (chip) chip.hidden = true;
    if (million.state !== 'idle') return true;
    million.state = 'waiting';

    function count() {
      const start = performance.now();
      let clicks = 0;
      function tick(now) {
        const p = Math.min(1, Math.max(0, now - start) / 1300);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(million.target * eased).toLocaleString('en-US') + '+';
        if (eased * 14 >= clicks + 1) {
          clicks = Math.floor(eased * 14);
          sound('tick', { step: eased });
        }
        if (p < 1) {
          requestAnimationFrame(tick);
          return;
        }
        el.dataset.currentCount = String(million.target);
        million.state = 'done';
        celebrate(tile, chip);
      }
      requestAnimationFrame(tick);
    }

    afterIntro(function () {
      const observer = new IntersectionObserver(
        function (entries) {
          if (!entries.some(function (e) { return e.isIntersecting; })) return;
          observer.disconnect();
          count();
        },
        { threshold: 0.6 }
      );
      observer.observe(tile);
    });
    return true;
  }

  /* ----------------------------------------------------------- 5. Theme show */

  // assets/theme-beat.json is precomputed from theme.mp3:
  //   bpm + grid  steady tempo; grid = [fromSecond, offset of a bar's first beat]
  //   kicks/claps the real drum hits as [ms, strength 1-9]
  //   level/bass/mid/high loudness curves, `rate` samples per second, base-36 digits
  // No Web Audio here, so playback is never at risk.
  (function setupThemeShow() {
    const audio = document.getElementById('theme-audio');
    const button = document.getElementById('theme-toggle-btn');
    const stadium = document.querySelector('.stadium-bg');
    const logo = document.querySelector('.logo-shield-wrap');
    if (!audio || !button || !stadium) return;

    const halftone = stadium.querySelector('.halftone-overlay');
    const BEAM_ANGLES = [12, -6, 6, -12];
    const FRONT_ANGLES = [-15, 15];
    const phone = window.matchMedia('(max-width: 759px)');
    // Crowd rows, far to near. Each row is painted once in 2 groups x 2 poses (arms down / up);
    // while the song plays the browser only moves these finished pictures.
    const ROW_HEIGHT = 170;
    const ROWS = [
      { gap: 27, size: 0.62, base: 64, fill: '#4a2c66', rim: '#c2602f', lift: 6 },
      { gap: 37, size: 0.84, base: 34, fill: '#2a1740', rim: '#f5a623', lift: 11 },
      { gap: 52, size: 1.14, base: 0, fill: '#0d0817', rim: '#ffbe0b', lift: 17 }
    ];
    const SHOUTS = ['طاخ!', 'أوووت!', 'هووبا!', 'جووول!', 'يا سلام!', 'العب!'];
    let beat = null;
    let beams = null;
    let crowd = null;
    let backlight = null;
    let glows = [];
    let sparks = [];
    let sparkNo = 0;
    let front = false; // phones: lights hang in front of the cards
    let layers = []; // { row, group, poses: [down, up] }
    let width = 0;
    let running = false;
    let show = 0; // 0 = crowd hidden, 1 = fully up
    let level = 0;
    let bands = [0, 0, 0]; // bass, mid, high: left, middle and right of the crowd
    let kick = 0; // jumps to the hit's strength, then decays
    let clap = 0;
    let clock = 0; // audio.currentTime, smoothed between its coarse updates
    let lastFrame = 0;
    let lastBeat = -1;
    let nextKick = 0;
    let nextClap = 0;
    let nextDrop = 0;
    let shoutNo = 0;
    let dancers = [];
    let lite = false; // weak phones: keep the crowd and the lights, stop the dancing cards
    let slowness = 0;

    function parse(raw) {
      const digits = function (s) { return Array.from(s, function (c) { return parseInt(c, 36) / 35; }); };
      const hits = function (list) { return list.map(function (h) { return { t: h[0] / 1000, power: h[1] / 9 }; }); };
      const map = {
        beatLength: 60 / raw.bpm, grid: raw.grid, rate: raw.rate,
        kicks: hits(raw.kicks), claps: hits(raw.claps), drops: [],
        level: digits(raw.level), bands: [digits(raw.bass), digits(raw.mid), digits(raw.high)]
      };
      // A drop = a kick that opens a loud stretch right after a quiet one
      const mean = function (from, to) {
        let sum = 0;
        for (let i = from; i < to; i += 1) sum += map.level[i] || 0;
        return sum / (to - from);
      };
      map.kicks.forEach(function (hit) {
        const i = Math.floor(hit.t * map.rate);
        const last = map.drops[map.drops.length - 1];
        const after = mean(i, i + 40);
        if (i < 20 || (last && hit.t - last.t < 8)) return;
        if (hit.power > 0.3 && after > 0.36 && after > 1.48 * mean(Math.max(0, i - 40), i)) map.drops.push(hit);
      });
      return map;
    }

    /** Beats since the first bar began: 5.25 = a quarter past the second beat of bar two. */
    function beatAt(time) {
      let offset = beat.grid[0][1];
      beat.grid.forEach(function (part) { if (time >= part[0]) offset = part[1]; });
      return (time - offset) / beat.beatLength;
    }

    function firstAfter(list, time) {
      const i = list.findIndex(function (hit) { return hit.t > time; });
      return i < 0 ? list.length : i;
    }

    function syncTo(time) {
      clock = time;
      lastBeat = Math.floor(beatAt(time));
      nextKick = firstAfter(beat.kicks, time);
      nextClap = firstAfter(beat.claps, time);
      nextDrop = firstAfter(beat.drops, time);
    }

    function seeded(n) { return Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; }

    function layoutCrowd() {
      width = window.innerWidth;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      layers.forEach(function (layer) { layer.poses.forEach(function (pose) { pose.remove(); }); });
      layers = [];
      ROWS.forEach(function (row, r) {
        [0, 1].forEach(function (group) {
          const poses = [false, true].map(function (up) {
            const canvas = document.createElement('canvas');
            canvas.width = (width + 80) * dpr;
            canvas.height = ROW_HEIGHT * dpr;
            canvas.style.width = width + 80 + 'px';
            const c = canvas.getContext('2d');
            c.lineCap = 'round';
            c.lineJoin = 'round';
            const count = Math.ceil((width + 80) / row.gap);
            for (let i = group; i < count; i += 2) {
              const seed = seeded(i + 1 + r * 97);
              const place = { x: (i + 0.5 + (seed - 0.5) * 0.35) * row.gap, y: ROW_HEIGHT - 58 - row.base - seed * 9 };
              // Rim light first, the dark figure slightly lower on top of it
              [row.rim, row.fill].forEach(function (color, pass) {
                c.setTransform(dpr * row.size, 0, 0, dpr * row.size, place.x * dpr, (place.y + pass * 2.2) * dpr);
                paintFan(c, color, i + r * 5, seed, up, pass === 1 && r > 0);
              });
            }
            crowd.appendChild(canvas);
            return canvas;
          });
          layers.push({ row: row, group: group, poses: poses, up: null });
        });
      });
      sparks.forEach(function (spark) { crowd.appendChild(spark); });
    }

    /** One supporter from the back, origin at the collar. Props are painted on the last pass only. */
    function paintFan(c, color, no, seed, up, props) {
      c.fillStyle = color;
      c.strokeStyle = color;
      c.beginPath();
      c.moveTo(-21, 150);
      c.lineTo(-20, 12);
      c.quadraticCurveTo(-19, -1, -6, -4);
      c.lineTo(-5, -14);
      c.lineTo(5, -14);
      c.lineTo(6, -4);
      c.quadraticCurveTo(19, -1, 20, 12);
      c.lineTo(21, 150);
      c.fill();
      c.beginPath();
      c.ellipse(0, -21, 9.5, 11.5, 0, 0, 6.29);
      c.fill();

      const look = no % 6;
      c.beginPath();
      if (look === 1) { // curly hair
        for (let a = 0; a < 9; a += 1) {
          const angle = Math.PI * (0.92 + (a / 8) * 1.16);
          c.moveTo(Math.cos(angle) * 10 + 5.5, -24 + Math.sin(angle) * 10);
          c.arc(Math.cos(angle) * 10, -24 + Math.sin(angle) * 10, 5.5, 0, 6.29);
        }
        c.moveTo(11, -26);
        c.arc(0, -26, 11, 0, 6.29);
      } else if (look === 2) { // cap
        c.arc(0, -25, 11, Math.PI, 0);
        c.lineTo(20, -25);
        c.lineTo(20, -22);
        c.lineTo(-11, -22);
      } else if (look === 4) { // headscarf
        c.moveTo(-15, 2);
        c.quadraticCurveTo(-15, -35, 0, -35);
        c.quadraticCurveTo(15, -35, 15, 2);
      } else if (look === 5) { // bun
        c.arc(0, -35, 5.5, 0, 6.29);
      }
      c.fill();

      const prop = no % 7; // 2: scarf, 4: offside flag, 6: phone light
      const raise = up ? 1 : prop === 2 || prop === 4 ? 0.55 : 0;
      if (!raise) return;
      const handY = -16 - raise * 36 - seed * 6;
      const spread = prop === 2 ? 23 : 13 + seed * 8;
      c.lineWidth = 8.5;
      [-1, 1].forEach(function (side) {
        if (prop === 4 && side < 0 && !up) return;
        c.beginPath();
        c.moveTo(side * 15, 5);
        c.quadraticCurveTo(side * 27, -8, side * spread, handY);
        c.stroke();
        c.beginPath();
        c.arc(side * spread, handY - 3, 5.5, 0, 6.29);
        c.fill();
      });
      if (!props) return;

      c.lineWidth = 2;
      c.strokeStyle = '#000';
      if (prop === 2) {
        for (let s = 0; s < 6; s += 1) {
          c.fillStyle = s % 2 ? '#ffbe0b' : '#d91e36';
          c.fillRect(-27 + s * 9, handY - 11, 9, 11);
        }
        c.strokeRect(-27, handY - 11, 54, 11);
      } else if (prop === 4) {
        c.beginPath();
        c.moveTo(spread, handY + 5);
        c.lineTo(spread, handY - 34);
        c.stroke();
        [['#d91e36', 0, 0], ['#ffbe0b', 1, 0], ['#ffbe0b', 0, 1], ['#d91e36', 1, 1]].forEach(function (q) {
          c.fillStyle = q[0];
          c.fillRect(spread + 1 + q[1] * 12, handY - 34 + q[2] * 9, 12, 9);
        });
        c.strokeRect(spread + 1, handY - 34, 24, 18);
      } else if (prop === 6) {
        c.fillStyle = '#f7efe2';
        c.fillRect(spread - 4, handY - 16, 8, 13);
        c.strokeRect(spread - 4, handY - 16, 8, 13);
      }
    }

    /** Neighbours take turns in quiet parts and jump together in loud ones; all land on the beat. */
    function moveCrowd(pos) {
      const beatNo = Math.floor(pos);
      const hop = Math.sin(Math.PI * (pos - beatNo));
      layers.forEach(function (layer, i) {
        const turn = (beatNo + layer.group) % 2 === 0 ? 1 : Math.min(1, Math.max(0.12, level * 1.7 - 0.5));
        const jump = hop * turn * layer.row.lift * (0.35 + level * 1.1) + bands[i % 3] * 5;
        const sway = Math.sin(Math.PI * pos + layer.group) * (2 + level * 6);
        const move =
          'translate3d(' + sway.toFixed(1) + 'px,' + ((1 - show) * ROW_HEIGHT - jump + kick * 3).toFixed(1) + 'px,0)';
        const up = clap > 0.3 || (level > 0.5 && turn > 0.9 && hop > 0.25);
        layer.poses[up ? 1 : 0].style.transform = move;
        if (up !== layer.up) {
          layer.up = up;
          layer.poses[1].style.visibility = up ? 'visible' : 'hidden';
          layer.poses[0].style.visibility = up ? 'hidden' : 'visible';
        }
      });
      backlight.style.opacity = (show * Math.min(1, 0.4 + level * 0.4 + kick * 0.35)).toFixed(3);
    }

    /** Camera flashes in the stands, on the claps. */
    function flashPhones() {
      for (let i = 0; i < 2; i += 1) {
        const spark = sparks[sparkNo % sparks.length];
        sparkNo += 1;
        spark.style.left = 4 + Math.random() * 92 + '%';
        spark.style.bottom = 34 + Math.random() * 62 + 'px';
        spark.animate(
          [{ opacity: 0, transform: 'scale(0.2)' }, { opacity: 1, transform: 'scale(1) rotate(20deg)', offset: 0.25 }, { opacity: 0, transform: 'scale(0.4) rotate(45deg)' }],
          { duration: 340, easing: 'ease-out' }
        );
      }
    }

    function shout(text, isDrop) {
      const el = document.createElement('span');
      el.className = 'kfx-shout' + (isDrop ? ' kfx-shout--drop' : '');
      el.setAttribute('aria-hidden', 'true');
      el.textContent = text;
      document.body.appendChild(el);
      const tilt = shoutNo % 2 ? 9 : -9;
      const drift = 14 + Math.random() * 46;
      const anim = el.animate(
        [
          { opacity: 0, transform: 'translate(0, 24px) scale(0.3) rotate(0deg)', easing: EASE_OUT },
          { opacity: 1, transform: 'translate(' + drift * 0.4 + 'px, -14px) scale(1.12) rotate(' + tilt + 'deg)', offset: 0.22 },
          { opacity: 1, transform: 'translate(' + drift * 0.7 + 'px, -34px) scale(1) rotate(' + tilt + 'deg)', offset: 0.7 },
          { opacity: 0, transform: 'translate(' + drift + 'px, -72px) scale(0.9) rotate(' + tilt + 'deg)' }
        ],
        { duration: isDrop ? 1500 : 950 }
      );
      anim.onfinish = anim.oncancel = function () { el.remove(); };
    }

    /** Little drum syllables next to the button, one per real hit. */
    function syllable(text, isClap, power) {
      const el = document.createElement('span');
      el.className = 'kfx-shout kfx-shout--hit' + (isClap ? ' kfx-shout--clap' : '');
      el.setAttribute('aria-hidden', 'true');
      el.textContent = text;
      document.body.appendChild(el);
      const size = 0.75 + power * 0.45;
      const anim = el.animate(
        [
          { opacity: 1, transform: 'scale(' + size * 1.35 + ')', easing: EASE_OUT },
          { opacity: 1, transform: 'translateY(-10px) scale(' + size + ')', offset: 0.35 },
          { opacity: 0, transform: 'translateY(-34px) scale(' + size * 0.9 + ')' }
        ],
        { duration: 430 }
      );
      anim.onfinish = anim.oncancel = function () { el.remove(); };
    }

    const DANCERS =
      '.section-title, .stat-tile, .platform-card, .flagship-spotlight, .short-spotlight, ' +
      '.pitch-player-card, .coach-card, .long-archive-card, .hof-card';

    /** Cards on screen keep their own layer for the whole song, so a beat never repaints them. */
    function findDancers() {
      const visible = [];
      document.querySelectorAll(DANCERS).forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (inViewport(rect)) visible.push({ el: el, big: rect.width > 330 && rect.height > 200 });
      });
      releaseDancers(visible.map(function (d) { return d.el; }));
      dancers = visible;
      dancers.forEach(function (d) { d.el.classList.add('kfx-dancer'); });
    }

    function releaseDancers(keep) {
      dancers.forEach(function (d) {
        if (keep.indexOf(d.el) < 0) d.el.classList.remove('kfx-dancer');
      });
    }

    /** One beat of dancing. Uses scale/rotate/translate, so it never fights the cards' own transforms. */
    function dance(number) {
      if (lite || level < 0.18 || document.querySelector('.modal-backdrop:not([hidden])')) return;
      const inBar = ((number % 4) + 4) % 4;
      const power = Math.min(1, level * 1.25) * (inBar === 0 ? 1.25 : 1);
      const options = { duration: beat.beatLength * 920, easing: 'ease-out' };
      dancers.forEach(function (d, i) {
        const mine = (i + number) % 2 === 0;
        const pop = (d.big ? 0 : mine ? 0.05 : 0.018) * power;
        const tilt = d.big ? 0 : (mine ? 1.7 : -1) * (inBar < 2 ? 1 : -1) * power;
        const lift = d.big ? -5 * power : mine ? -7 * power : 0;
        d.el.animate(
          [
            { scale: '1', rotate: '0deg', translate: '0 0' },
            { scale: String(1 + pop), rotate: tilt + 'deg', translate: '0 ' + lift + 'px', offset: 0.14 },
            { scale: '1', rotate: '0deg', translate: '0 0' }
          ],
          options
        );
      });
      if (halftone) halftone.animate([{ opacity: 0.14 + 0.4 * power }, { opacity: 0.14 }], options);
    }

    function onBeat(number) {
      // Measuring once per bar is enough: scrolling is slower than the music
      if (number % 2 === 0 && !lite) findDancers();
      dance(number);
      if (number % 16 === 0 && level > 0.4) {
        shout(SHOUTS[shoutNo % SHOUTS.length], false);
        shoutNo += 1;
      }
    }

    function frame(now) {
      const gap = Math.max(0, now - lastFrame) / 1000;
      const dt = Math.min(0.05, gap);
      lastFrame = now;
      const playing = !audio.paused && !audio.ended;
      // Counts up while frames are really slow (under ~22 fps), down while they are fine. A battery
      // saver caps phones at 30 fps, which is not weakness; gaps over 0.2s are a hidden tab.
      if (!lite && gap < 0.2) {
        slowness = Math.max(0, slowness + (gap > 0.045 ? gap : -gap));
        if (slowness > 1.2) {
          lite = true;
          releaseDancers([]);
          dancers = [];
        }
      }
      show += (playing ? 1 - show : -show) * Math.min(1, dt * (playing ? 5 : 8));
      kick *= Math.pow(0.002, dt);
      clap *= Math.pow(0.004, dt);

      if (playing) {
        const drift = audio.currentTime - clock - dt;
        if (Math.abs(drift) > 0.12) syncTo(audio.currentTime);
        else clock += dt + drift * 0.15;

        for (; nextKick < beat.kicks.length && beat.kicks[nextKick].t <= clock; nextKick += 1) {
          kick = Math.max(kick, beat.kicks[nextKick].power);
          if (kick > 0.35) syllable('دُم', false, kick);
        }
        for (; nextClap < beat.claps.length && beat.claps[nextClap].t <= clock; nextClap += 1) {
          clap = Math.max(clap, beat.claps[nextClap].power);
          if (clap > 0.5) {
            syllable('تَك', true, clap);
            flashPhones();
          }
        }
        for (; nextDrop < beat.drops.length && beat.drops[nextDrop].t <= clock; nextDrop += 1) {
          shout('يلااا!', true);
          throwConfetti(button.getBoundingClientRect());
        }
      }

      const pos = beatAt(clock);
      if (playing && Math.floor(pos) !== lastBeat) {
        lastBeat = Math.floor(pos);
        onBeat(lastBeat);
      }

      const sample = Math.floor(clock * beat.rate);
      const ease = Math.min(1, dt * 14);
      level += ((playing ? beat.level[sample] || 0 : 0) - level) * Math.min(1, dt * 7);
      bands = bands.map(function (value, i) {
        return value + ((playing ? beat.bands[i][sample] || 0 : 0) - value) * ease;
      });

      moveCrowd(pos);

      // Beams swing to a new spot on each beat; gold and crimson pairs trade the spotlight
      const beatNo = Math.floor(pos);
      const swing = 1 - Math.pow(1 - Math.min(1, (pos - beatNo) * 1.7), 3);
      const from = beatNo % 2 ? 1 : -1;
      const reach = (6 + level * 15) * (from - 2 * from * swing);
      const angles = front ? FRONT_ANGLES : BEAM_ANGLES;
      Array.from(beams.children).forEach(function (beam, i) {
        const lit = (i % 2 === 0) === (beatNo % 2 === 0);
        const glow = show * Math.min(1, 0.12 + level * 0.4 + (lit ? 0.45 * level + kick * 0.25 : 0));
        beam.style.transform = 'rotate(' + (angles[i] + (i < angles.length / 2 ? reach : -reach)).toFixed(2) + 'deg)';
        beam.style.opacity = glow.toFixed(3);
      });
      // Both screen edges breathe with the bass; the kick lights gold and crimson in turn
      glows.forEach(function (glow, i) {
        const mine = (beatNo + i) % 2 === 0 ? 1 : 0.3;
        glow.style.opacity = (show * Math.min(1, level * 0.3 + kick * 0.75 * mine)).toFixed(3);
      });

      button.style.transform =
        'translateY(' + (-kick * 10).toFixed(1) + 'px) scale(' + (1 + kick * 0.16 + clap * 0.05).toFixed(3) + ')';
      if (logo) {
        logo.style.transform =
          'scale(' + (1 + kick * 0.12).toFixed(3) + ') rotate(' + (Math.sin(Math.PI * pos) * level * 5).toFixed(2) + 'deg)';
      }

      if (playing || show > 0.02) {
        requestAnimationFrame(frame);
        return;
      }
      running = false;
      show = kick = clap = level = 0;
      crowd.remove();
      beams.remove();
      glows.forEach(function (glow) { glow.remove(); });
      releaseDancers([]);
      dancers = [];
      button.style.transform = '';
      if (logo) logo.style.transform = '';
      root.classList.remove('kfx-live');
    }

    /** A small bitmap stretched by CSS: far cheaper to move than a clipped gradient. */
    function paintBeam(rgb, fromTop) {
      const beam = document.createElement('canvas');
      beam.width = 92;
      beam.height = 260;
      const c = beam.getContext('2d');
      if (fromTop) c.setTransform(1, 0, 0, -1, 0, 260);
      const light = c.createLinearGradient(0, 260, 0, 0);
      light.addColorStop(0, 'rgba(' + rgb + ',0.65)');
      light.addColorStop(0.88, 'rgba(' + rgb + ',0)');
      c.fillStyle = light;
      c.beginPath();
      c.moveTo(43, 260);
      c.lineTo(49, 260);
      c.lineTo(91, 0);
      c.lineTo(1, 0);
      c.fill();
      return beam;
    }

    /** Desktop: four beams behind the page. Phones: cards hide the background, so two hang in front. */
    function hangLights() {
      front = phone.matches;
      beams = document.createElement('div');
      beams.className = 'kfx-beams' + (front ? ' kfx-beams--front' : '');
      const spots = front
        ? [['4%', '255,190,11'], ['96%', '217,30,54']]
        : [['8%', '255,190,11'], ['34%', '217,30,54'], ['66%', '255,190,11'], ['92%', '217,30,54']];
      spots.forEach(function (b) {
        const beam = paintBeam(b[1], front);
        beam.style.left = b[0];
        beams.appendChild(beam);
      });
      (front ? document.body : stadium).appendChild(beams);
    }

    function start() {
      if (!beat || running || audio.paused) return;
      running = true;
      if (!crowd) {
        const make = function (name) {
          const el = document.createElement('div');
          el.className = name;
          el.setAttribute('aria-hidden', 'true');
          return el;
        };
        crowd = make('kfx-crowd');
        backlight = make('kfx-backlight');
        crowd.appendChild(backlight);
        glows = [make('kfx-glow kfx-glow--gold'), make('kfx-glow kfx-glow--crimson')];
        for (let i = 0; i < 6; i += 1) sparks.push(make('kfx-spark'));
        window.addEventListener('resize', function () {
          if (!running || window.innerWidth === width) return;
          layoutCrowd();
          beams.remove();
          hangLights();
        });
      }
      if (window.innerWidth !== width) layoutCrowd();
      hangLights();
      glows.forEach(function (glow) { document.body.appendChild(glow); });
      document.body.appendChild(crowd);
      root.classList.add('kfx-live');
      syncTo(audio.currentTime);
      lastFrame = performance.now();
      requestAnimationFrame(frame);
    }

    audio.addEventListener('playing', function () {
      if (beat) {
        start();
        return;
      }
      fetch('assets/theme-beat.json')
        .then(function (res) { return res.ok ? res.json() : Promise.reject(); })
        .then(function (raw) {
          beat = parse(raw);
          start();
        })
        .catch(function () {}); // no beat map: the song simply plays without the show
    });
  })();

  window.KFX = {
    capturePitch: capturePitch,
    enterPitch: enterPitch,
    liftCover: liftCover,
    returnCover: returnCover,
    millionRun: millionRun
  };
})();
