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

  function inViewport(rect) {
    return rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  }

  /* ---------------------------------------------------------------- 1. Intro */

  const afterIntro = (function () {
    const overlay = document.getElementById('kfx-overlay');
    if (!overlay || !root.classList.contains('kfx-intro')) {
      return function (fn) { fn(); };
    }

    let done = false;
    const queue = [];

    function finish() {
      if (done) return;
      done = true;
      window.removeEventListener('keydown', skip);
      overlay.remove();
      queue.splice(0).forEach(function (fn) { fn(); });
    }
    function skip() {
      root.classList.add('kfx-skip');
      setTimeout(finish, 180);
    }

    overlay.addEventListener('pointerdown', skip);
    overlay.addEventListener('wheel', skip, { passive: true });
    window.addEventListener('keydown', skip);
    overlay.addEventListener('animationend', function (event) {
      if (event.target === overlay) finish();
    });
    setTimeout(finish, 2600);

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
          row.querySelectorAll('.pitch-player-card').forEach(dropIn);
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
      function tick(now) {
        const p = Math.min(1, Math.max(0, now - start) / 1300);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(million.target * eased).toLocaleString('en-US') + '+';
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
    const HEIGHT = 110;
    const BEAM_ANGLES = [12, -6, 6, -12];
    const POSES = 7; // arms down ... arms fully up
    const CELL = { w: 92, h: 140, ox: 42, oy: 96 };
    const LOOKS = [
      { body: '#2b1f45', head: '#3a2b59', flag: '' },
      { body: '#d91e36', head: '#f7efe2', flag: '' },
      { body: '#4a3570', head: '#f7efe2', flag: '' },
      { body: '#f5a623', head: '#f7efe2', flag: '' },
      { body: '#4a3570', head: '#f7efe2', flag: '#ffbe0b' },
      { body: '#f5a623', head: '#f7efe2', flag: '#d91e36' }
    ];
    const SHOUTS = ['طاخ!', 'أوووت!', 'هووبا!', 'جووول!', 'يا سلام!', 'العب!'];
    let beat = null;
    let beams = null;
    let canvas = null;
    let sprites = null;
    let dpr = 1;
    let ctx = null;
    let fans = [];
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
    let lite = false; // weak phones: keep the crowd and the dancing, drop the full-screen lights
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

    function layoutCrowd() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!sprites) sprites = paintSprites();
      width = window.innerWidth;
      canvas.width = width * dpr;
      canvas.height = HEIGHT * dpr;
      fans = [];
      [{ gap: 34, size: 0.82, y: 16, back: true }, { gap: 42, size: 1, y: 0, back: false }].forEach(function (row) {
        const count = Math.ceil(width / row.gap) + 1;
        for (let i = 0; i < count; i += 1) {
          const seed = Math.abs(Math.sin((i + 1) * (row.back ? 12.9 : 78.2)) * 43758) % 1;
          fans.push({
            x: i * row.gap + (row.back ? row.gap / 2 : 0) + (seed - 0.5) * 10,
            y: row.y,
            size: row.size * (0.92 + seed * 0.16),
            seed: seed,
            side: i % 2,
            place: (i * row.gap) / width, // 0 = left edge, 1 = right edge
            look: row.back ? 0 : i % 5 === 2 ? 4 + (i % 2) : 1 + Math.floor(seed * 2.99)
          });
        }
      });
    }

    /** Every look in every arm pose, painted once; frames then only blit images. */
    function paintSprites() {
      const atlas = document.createElement('canvas');
      atlas.width = CELL.w * POSES * dpr;
      atlas.height = CELL.h * LOOKS.length * dpr;
      const c = atlas.getContext('2d');
      c.lineJoin = 'round';
      c.lineCap = 'round';
      LOOKS.forEach(function (look, row) {
        for (let pose = 0; pose < POSES; pose += 1) {
          c.setTransform(dpr, 0, 0, dpr, (pose * CELL.w + CELL.ox) * dpr, (row * CELL.h + CELL.oy) * dpr);
          paintFan(c, look, pose / (POSES - 1));
        }
      });
      return atlas;
    }

    function paintFan(c, look, up) {
      const handY = -18 - up * 34;
      [-1, 1].forEach(function (dir) {
        const hx = dir * (18 - up * 3);
        c.beginPath();
        c.moveTo(dir * 9, -20);
        c.lineTo(hx, handY);
        c.lineWidth = 9;
        c.strokeStyle = '#000';
        c.stroke();
        c.lineWidth = 4.5;
        c.strokeStyle = look.body;
        c.stroke();
        if (look.flag && dir === 1) {
          c.lineWidth = 2.5;
          c.strokeStyle = '#000';
          c.fillStyle = look.flag;
          c.beginPath();
          c.moveTo(hx, handY + 6);
          c.lineTo(hx + 3, handY - 28);
          c.stroke();
          c.beginPath();
          c.moveTo(hx + 3, handY - 28);
          c.quadraticCurveTo(hx + 14, handY - 36, hx + 27, handY - 27);
          c.lineTo(hx + 25, handY - 11);
          c.quadraticCurveTo(hx + 13, handY - 19, hx + 2, handY - 12);
          c.closePath();
          c.fill();
          c.stroke();
        }
      });

      c.lineWidth = 2.5;
      c.strokeStyle = '#000';
      c.fillStyle = look.body;
      c.beginPath();
      c.moveTo(-14, 40);
      c.lineTo(-14, -12);
      c.quadraticCurveTo(-13, -25, 0, -25);
      c.quadraticCurveTo(13, -25, 14, -12);
      c.lineTo(14, 40);
      c.fill();
      c.stroke();
      c.fillStyle = look.head;
      c.beginPath();
      c.arc(0, -34, 9.5, 0, 6.29);
      c.fill();
      c.stroke();
    }

    function drawFan(fan, pos) {
      // Everybody lands exactly on the beat. Quiet parts: neighbours take turns; loud parts: all jump.
      const phase = pos - Math.floor(pos);
      const turn = (Math.floor(pos) + fan.side) % 2 === 0 ? 1 : Math.min(1, Math.max(0.15, level * 1.7 - 0.5));
      const band = bands[Math.min(2, Math.floor(fan.place * 3))];
      const jump = Math.sin(Math.PI * phase) * turn * (3 + level * 17 + fan.seed * 3) + band * 9;
      const pose = Math.round(Math.min(1, level * 0.45 + clap * 0.75 + band * 0.2) * (POSES - 1));
      const sway = Math.sin(Math.PI * pos) * (0.05 + level * 0.1);
      const kx = fan.size * dpr * (1 + kick * 0.08);
      const ky = fan.size * dpr * (1 - kick * 0.13);
      ctx.setTransform(
        Math.cos(sway) * kx, Math.sin(sway) * kx, -Math.sin(sway) * ky, Math.cos(sway) * ky,
        fan.x * dpr, (HEIGHT - fan.y - jump + (1 - show) * HEIGHT) * dpr
      );
      ctx.drawImage(
        sprites,
        pose * CELL.w * dpr, fan.look * CELL.h * dpr, CELL.w * dpr, CELL.h * dpr,
        -CELL.ox, -CELL.oy, CELL.w, CELL.h
      );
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
      if (level < 0.18 || document.querySelector('.modal-backdrop:not([hidden])')) return;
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
      if (halftone && !lite) halftone.animate([{ opacity: 0.14 + 0.4 * power }, { opacity: 0.14 }], options);
    }

    function onBeat(number) {
      // Measuring once per bar is enough: scrolling is slower than the music
      if (number % 2 === 0) findDancers();
      dance(number);
      document.dispatchEvent(
        new CustomEvent('kfx:beat', { detail: { number: number, level: level, length: beat.beatLength } })
      );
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
      // Counts up while frames are slow (under ~42 fps), down while they are fine
      // (gaps over 0.2s are a throttled background tab, not a weak phone)
      if (!lite && gap < 0.2) {
        slowness = Math.max(0, slowness + (dt > 0.024 ? dt : -dt));
        if (slowness > 1.2) {
          lite = true;
          beams.remove();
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
          if (clap > 0.5) syllable('تَك', true, clap);
        }
        for (; nextDrop < beat.drops.length && beat.drops[nextDrop].t <= clock; nextDrop += 1) {
          shout('يلااا!', true);
          document.dispatchEvent(new CustomEvent('kfx:drop'));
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

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      fans.forEach(function (fan) { drawFan(fan, pos); });

      // Beams swing to a new spot on each beat; gold and crimson pairs trade the spotlight
      const beatNo = Math.floor(pos);
      const swing = 1 - Math.pow(1 - Math.min(1, (pos - beatNo) * 1.7), 3);
      const from = beatNo % 2 ? 1 : -1;
      const reach = (6 + level * 15) * (from - 2 * from * swing);
      if (!lite) Array.from(beams.children).forEach(function (beam, i) {
        const lit = (i % 2 === 0) === (beatNo % 2 === 0);
        const glow = show * Math.min(1, 0.12 + level * 0.4 + (lit ? 0.45 * level + kick * 0.25 : 0));
        beam.style.transform = 'rotate(' + (BEAM_ANGLES[i] + (i < 2 ? reach : -reach)).toFixed(2) + 'deg)';
        beam.style.opacity = glow.toFixed(3);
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
      canvas.remove();
      beams.remove();
      releaseDancers([]);
      dancers = [];
      button.style.transform = '';
      if (logo) logo.style.transform = '';
      root.classList.remove('kfx-live');
    }

    /** A small bitmap stretched by CSS: far cheaper to move than a clipped gradient. */
    function paintBeam(rgb) {
      const beam = document.createElement('canvas');
      beam.width = 92;
      beam.height = 260;
      const c = beam.getContext('2d');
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

    function start() {
      if (!beat || running || audio.paused) return;
      running = true;
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.className = 'kfx-crowd';
        canvas.setAttribute('aria-hidden', 'true');
        ctx = canvas.getContext('2d');
        beams = document.createElement('div');
        beams.className = 'kfx-beams';
        [['8%', '255,190,11'], ['34%', '217,30,54'], ['66%', '255,190,11'], ['92%', '217,30,54']].forEach(function (b) {
          const beam = paintBeam(b[1]);
          beam.style.left = b[0];
          beams.appendChild(beam);
        });
        window.addEventListener('resize', function () {
          if (running && window.innerWidth !== width) layoutCrowd();
        });
      }
      layoutCrowd();
      document.body.appendChild(canvas);
      if (!lite) stadium.appendChild(beams);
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
    afterIntro: afterIntro,
    capturePitch: capturePitch,
    enterPitch: enterPitch,
    liftCover: liftCover,
    returnCover: returnCover,
    millionRun: millionRun
  };
})();
