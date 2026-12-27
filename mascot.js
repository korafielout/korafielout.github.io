/**
 * كورة في الأوت: The mascot (zero dependencies)
 * Loaded after app.js. Listens to `kfx:beat` / `kfx:drop` from fx.js and asks app.js to open
 * an episode with a `kora:watch` event. With reduced motion he only changes pose when tapped.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------ What he says */

  // pose: idle | point | flag | think | cheer | shock | kick
  // act (optional): { label, watch: 'latest' | 'top' } or { label, suggest: true } or { label, go: '#id' }
  const GREETING = { pose: 'point', text: 'أهلاً بيك في الأوت! اللعب الحلو كله بره الخط.' };
  const LINES = [
    { pose: 'point', text: 'أحدث حلقة نزلت. شفتها ولا لسه؟', act: { label: 'شوفها', watch: 'latest' } },
    { pose: 'flag', text: 'أوووت! رقم من غير مصدر ما يعدّيش من هنا.' },
    { pose: 'shock', text: 'لسه ما شفتش أكتر حلقة اتشافت؟!', act: { label: 'وريني', watch: 'top' } },
    { pose: 'kick', text: 'خد دي! كل سبت وثلاثاء الساعة 6.' },
    { pose: 'think', text: 'في دماغك سؤال كروي؟ قوله وأنا أحقق.', act: { label: 'اقترح حلقة', suggest: true } },
    { pose: 'cheer', text: 'عدّينا المليون مشاهدة! شكراً يا كشّافين.' }
  ];
  const POKED = { pose: 'shock', text: 'بالراحة عليا! أنا محلل مش كورة.' };
  const DANCING = { text: 'استنى.. دي الحتة بتاعتي!' };

  // One comment per section, once per visit, from the corner
  const CORNER = {
    'archive-section': { text: 'دوس على أي لاعب، كل واحد وراه حكاية.' },
    'platforms-section': { text: 'اختار ملعبك، إحنا في كل حتة.' },
    'hall-of-fame-section': { text: 'دول جابوا أفكار حلقات. فاضل اسمك!', act: { label: 'اقترح حلقة', suggest: true } }
  };

  /* ------------------------------------------------------------------- Setup */

  const kora = document.getElementById('kora');
  const button = document.getElementById('kora-btn');
  const bubble = document.getElementById('kora-bubble');
  const hero = document.querySelector('.hero');
  if (!kora || !button || !bubble || !hero) return;

  const POSES = ['point', 'flag', 'think', 'cheer', 'shock', 'kick', 'dance'];
  const QUIET_KEY = 'korafielout_kora_quiet';
  const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const calm =
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    !Element.prototype.animate ||
    !('IntersectionObserver' in window);

  const figure = kora.querySelector('.kora-figure');
  const idle = figure.querySelector('.kora-idle');
  const heads = figure.querySelectorAll('.kora-head'); // outline behind the body + face in front
  const irises = figure.querySelectorAll('.kora-eye img');
  let heroVisible = true;
  let dancing = false;
  let poseTimer = 0;
  let current = GREETING;

  function modalOpen() {
    return Boolean(document.querySelector('.modal-backdrop:not([hidden])'));
  }

  function addPoses(target, names) {
    names.forEach(function (name) {
      const img = document.createElement('img');
      img.className = 'kora-pose';
      img.dataset.pose = name;
      img.alt = '';
      img.decoding = 'async';
      img.src = 'assets/kora/' + name + '.webp';
      target.appendChild(img);
    });
  }

  /** Shows a pose; anything missing or still downloading falls back to the idle rig. */
  function showPose(target, name, flipped) {
    let found = null;
    target.querySelectorAll('.kora-pose').forEach(function (img) {
      const on = img.dataset.pose === name && img.complete && img.naturalWidth > 0;
      img.classList.toggle('is-on', on);
      if (on) found = img;
    });
    target.classList.toggle('is-posing', Boolean(found));
    target.classList.toggle('is-flipped', Boolean(found && flipped));
    return Boolean(found);
  }

  function squash(target) {
    if (calm) return;
    target.animate(
      [
        { transform: 'scale(1.1, 0.86)' },
        { transform: 'translateY(-5%) scale(0.95, 1.07)', offset: 0.4 },
        { transform: 'scale(1.03, 0.97)', offset: 0.72 },
        { transform: 'none' }
      ],
      { duration: 340, easing: 'ease-out' }
    );
  }

  function strike(name, hold) {
    clearTimeout(poseTimer);
    if (showPose(figure, name)) squash(figure);
    if (name !== 'idle') {
      poseTimer = setTimeout(function () {
        if (dancing) return;
        showPose(figure, 'idle');
        squash(figure);
      }, hold);
    }
  }

  /* ------------------------------------------------------------------ Talking */

  function run(act) {
    if (act.suggest) {
      const opener = document.querySelector('[data-open-suggest]');
      if (opener) opener.click();
      return;
    }
    if (act.go) {
      const section = document.querySelector(act.go);
      if (section) section.scrollIntoView();
      return;
    }
    const id = episodeFor(act.watch);
    if (id) document.dispatchEvent(new CustomEvent('kora:watch', { detail: id }));
  }

  function episodeFor(kind) {
    const data = window.SHOW_DATA || {};
    if (kind === 'latest') return data.spotlights && data.spotlights.shortId;
    let best = null;
    (data.episodes || []).forEach(function (ep) {
      const total = Object.values(ep.views || {}).reduce(function (sum, n) { return sum + (Number(n) || 0); }, 0);
      if (!best || total > best.total) best = { id: ep.id, total: total };
    });
    return best && best.id;
  }

  function say(box, line) {
    box.querySelector('.kora-text').textContent = line.text;
    const act = box.querySelector('.kora-act');
    act.hidden = !line.act;
    act.textContent = line.act ? line.act.label : '';
    act.onclick = line.act ? function () { run(line.act); } : null;
    if (calm) return;
    box.animate(
      [
        { transform: 'scale(0.6) rotate(5deg)', opacity: 0 },
        { transform: 'scale(1.06) rotate(-1.5deg)', opacity: 1, offset: 0.6 },
        { transform: 'none', opacity: 1 }
      ],
      { duration: 280, easing: 'ease-out' }
    );
  }

  function perform(line) {
    current = line;
    say(bubble, line);
    strike(line.pose, line.pose === 'kick' ? 1100 : 2600);
    if (line.pose === 'kick') kickBall();
  }

  /** The ball leaves his foot, hits the logo and bounces out of the header. */
  function kickBall() {
    const logo = document.querySelector('.logo-shield-wrap');
    const art = document.querySelector('.theme-ball');
    if (calm || !logo || !art) return;
    const stage = hero.getBoundingClientRect();
    const foot = figure.getBoundingClientRect();
    const target = logo.getBoundingClientRect();
    const x0 = foot.left - stage.left + foot.width * 0.95;
    const y0 = foot.top - stage.top + foot.height * 0.5;
    const x1 = target.left - stage.left + target.width * 0.42;
    const y1 = target.top - stage.top + target.height * 0.42;
    const at = function (x, y, turn, size) {
      return 'translate(' + (x - 15) + 'px,' + (y - 15) + 'px) rotate(' + turn + 'deg) scale(' + size + ')';
    };
    const ball = document.createElement('div');
    ball.className = 'kora-ball';
    ball.setAttribute('aria-hidden', 'true');
    const svg = art.cloneNode(true);
    svg.removeAttribute('class');
    ball.appendChild(svg);
    hero.appendChild(ball);
    const flight = ball.animate(
      [
        { transform: at(x0, y0, 0, 1), easing: 'cubic-bezier(0.2, 0.6, 0.5, 1)' },
        { transform: at(x1, y1, 420, 1.5), offset: 0.3, easing: 'cubic-bezier(0.3, 0, 0.8, 0.6)' },
        { transform: at(x1 + 70, y1 - 46, 620, 1.3), offset: 0.5, easing: 'cubic-bezier(0.4, 0, 1, 0.7)' },
        { transform: at(x1 + 190, stage.height + 50, 1000, 1), offset: 1 }
      ],
      { duration: 1150 }
    );
    flight.onfinish = flight.oncancel = function () { ball.remove(); };
    logo.animate(
      [
        { rotate: '0deg', scale: '1' },
        { rotate: '9deg', scale: '0.92', offset: 0.15 },
        { rotate: '-6deg', scale: '1.05', offset: 0.45 },
        { rotate: '3deg', scale: '1', offset: 0.7 },
        { rotate: '0deg', scale: '1' }
      ],
      { duration: 620, delay: 345, easing: 'ease-out' }
    );
  }

  let openingTimer = 0;
  let lineNo = -1;
  let taps = [];
  button.addEventListener('click', function () {
    clearTimeout(openingTimer);
    if (dancing) return;
    const now = Date.now();
    taps = taps.filter(function (t) { return now - t < 2200; }).concat(now);
    if (taps.length >= 5) {
      taps = [];
      perform(POKED);
      return;
    }
    lineNo = (lineNo + 1) % LINES.length;
    perform(LINES[lineNo]);
  });

  // Poses download after the page itself, so they never delay the covers
  function loadPoses() { addPoses(figure, POSES); }
  if (document.readyState === 'complete') loadPoses();
  else window.addEventListener('load', loadPoses);

  if (calm) return;

  /* -------------------------------------------------------------- Being alive */

  kora.classList.add('kora-breathing');

  function start() {
    figure.animate(
      [
        { transform: 'translateY(105%)', easing: 'cubic-bezier(0.2, 0.8, 0.4, 1)' },
        { transform: 'translateY(-9%) scale(0.95, 1.06)', offset: 0.55, easing: 'ease-in' },
        { transform: 'scale(1.09, 0.88)', offset: 0.78, easing: 'ease-out' },
        { transform: 'none' }
      ],
      { duration: 640 }
    );
    say(bubble, GREETING);
    // He introduces the latest episode once, then stays quiet until someone taps him
    openingTimer = setTimeout(function () {
      if (dancing || !heroVisible || modalOpen()) return;
      lineNo = 0;
      perform(LINES[0]);
    }, 5200);
  }
  if (window.KFX && window.KFX.afterIntro) window.KFX.afterIntro(start);
  else start();

  function tiltHead(transform) {
    heads.forEach(function (part) { part.style.transform = transform; });
  }

  function look(x, y) {
    irises.forEach(function (img) { img.style.transform = 'translate(' + x * 13 + '%,' + y * 8 + '%)'; });
    tiltHead('rotate(' + (x * 3.2).toFixed(2) + 'deg) translateY(' + (y * 0.5).toFixed(2) + '%)');
  }

  let lastPointer = 0;
  let lookQueued = false;
  function lookAt(event) {
    lastPointer = Date.now();
    if (!heroVisible || lookQueued || dancing) return;
    lookQueued = true;
    requestAnimationFrame(function () {
      lookQueued = false;
      const box = figure.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width * 0.51);
      const dy = event.clientY - (box.top + box.height * 0.31);
      const far = Math.max(1, Math.hypot(dx, dy));
      const reach = Math.min(1, far / 160);
      look((dx / far) * reach, (dy / far) * reach);
    });
  }
  window.addEventListener('pointermove', lookAt, { passive: true });
  window.addEventListener('pointerdown', lookAt, { passive: true });

  function live() {
    if (heroVisible && !document.hidden && !dancing) {
      idle.classList.add('is-blinking');
      setTimeout(function () { idle.classList.remove('is-blinking'); }, 130);
      if (Date.now() - lastPointer > 4000) look(Math.random() * 1.6 - 0.8, Math.random() * 0.8 - 0.2);
    }
    setTimeout(live, 2200 + Math.random() * 2600);
  }
  setTimeout(live, 1800);

  /* --------------------------------------------------------------- The corner */

  const dock = document.createElement('div');
  dock.className = 'kora-dock';
  dock.hidden = true;
  dock.innerHTML =
    '<div class="kora-bubble"><p class="kora-text" role="status"></p>' +
    '<button type="button" class="kora-act" hidden></button>' +
    '<button type="button" class="kora-close" aria-label="إخفاء الشخصية من الركن"><span aria-hidden="true">×</span></button></div>' +
    '<button type="button" class="kora-peek" aria-label="ارجع لأول الصفحة">' +
    '<img src="assets/kora/peek.webp" alt="" width="342" height="414" loading="lazy" /></button>';
  document.body.appendChild(dock);
  const dockBubble = dock.querySelector('.kora-bubble');
  const peek = dock.querySelector('.kora-peek');

  const stand = document.createElement('div');
  stand.className = 'kora-stand';
  stand.hidden = true;
  stand.setAttribute('aria-hidden', 'true');
  stand.innerHTML = '<span class="kora-figure"></span>';
  document.body.appendChild(stand);
  const standFigure = stand.firstChild;

  let quiet = false;
  try { quiet = localStorage.getItem(QUIET_KEY) === '1'; } catch (_) {}
  const visited = {};
  let dockTimer = 0;
  let dwellTimer = 0;
  let lastVisit = 0;
  let leaving = false;

  function comeUp(line) {
    lastVisit = Date.now();
    leaving = false;
    dock.hidden = false;
    peek.animate(
      [
        { transform: 'translateY(102%)', easing: 'cubic-bezier(0.2, 0.9, 0.4, 1)' },
        { transform: 'translateY(-7%)', offset: 0.65 },
        { transform: 'none' }
      ],
      { duration: 420 }
    );
    say(dockBubble, line);
    clearTimeout(dockTimer);
    dockTimer = setTimeout(goDown, 7000);
  }

  function goDown() {
    clearTimeout(dockTimer);
    if (dock.hidden || leaving) return;
    if (dock.matches(':hover') || dock.contains(document.activeElement)) {
      dockTimer = setTimeout(goDown, 1500);
      return;
    }
    leave();
  }

  function leave() {
    clearTimeout(dockTimer);
    if (dock.hidden || leaving) return;
    leaving = true;
    dockBubble.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(0.7)' }], { duration: 160, fill: 'forwards' });
    const exit = peek.animate(
      [{ transform: 'none' }, { transform: 'translateY(102%)' }],
      { duration: 260, easing: 'ease-in', fill: 'forwards' }
    );
    exit.onfinish = function () {
      dock.hidden = true;
      leaving = false;
      dock.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
    };
  }

  dock.querySelector('.kora-close').addEventListener('click', function () {
    quiet = true;
    try { localStorage.setItem(QUIET_KEY, '1'); } catch (_) {}
    leave();
  });
  dock.querySelector('.kora-act').addEventListener('click', leave);
  peek.addEventListener('click', function () {
    leave();
    window.scrollTo({ top: 0 });
  });

  function maybeVisit(id) {
    if (quiet || visited[id] || dancing || heroVisible || !dock.hidden || modalOpen()) return;
    if (document.activeElement && document.activeElement.matches('input, textarea')) return;
    if (Date.now() - lastVisit < 12000) return;
    visited[id] = true;
    comeUp(CORNER[id]);
  }

  // A section counts once it has held the middle of the screen for a moment
  const sections = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        clearTimeout(dwellTimer);
        dwellTimer = setTimeout(function () { maybeVisit(entry.target.id); }, 900);
      });
    },
    { rootMargin: '-48% 0px -48% 0px' }
  );
  Object.keys(CORNER).forEach(function (id) {
    const section = document.getElementById(id);
    if (section) sections.observe(section);
  });

  new IntersectionObserver(function (entries) {
    heroVisible = entries[entries.length - 1].isIntersecting;
    kora.classList.toggle('kora-breathing', heroVisible);
    if (heroVisible) leave();
    if (dancing) stand.hidden = heroVisible;
  }, { threshold: 0.12 }).observe(hero);

  /* -------------------------------------------------------- Dancing to the theme */

  let danceEnd = 0;
  let cheerUntil = 0;

  function startDancing() {
    dancing = true;
    clearTimeout(poseTimer);
    leave();
    look(0, 0);
    say(bubble, DANCING);
    if (!standFigure.firstChild) addPoses(standFigure, ['dance', 'cheer']);
    stand.hidden = heroVisible;
  }

  function stopDancing() {
    clearTimeout(danceEnd);
    if (!dancing) return;
    dancing = false;
    stand.hidden = true;
    tiltHead('');
    showPose(figure, 'idle');
    squash(figure);
    say(bubble, current);
  }

  document.addEventListener('kfx:beat', function (event) {
    const beat = event.detail;
    if (!dancing) startDancing();
    clearTimeout(danceEnd);
    danceEnd = setTimeout(stopDancing, beat.length * 2600);

    const target = heroVisible ? figure : standFigure;
    const inBar = ((beat.number % 4) + 4) % 4;
    const power = Math.min(1, 0.35 + beat.level * 1.3);
    if (Date.now() < cheerUntil) {
      showPose(target, 'cheer', inBar % 2 === 1);
    } else if (heroVisible && beat.level < 0.2) {
      // Quiet part: he only nods
      showPose(target, 'idle');
      tiltHead('rotate(' + (inBar % 2 ? 4 : -4) + 'deg)');
    } else {
      showPose(target, inBar === 3 && beat.level > 0.45 ? 'cheer' : 'dance', inBar % 2 === 1);
    }
    target.animate(
      [
        { transform: 'scale(' + (1 + 0.07 * power) + ',' + (1 - 0.1 * power) + ')', easing: 'ease-out' },
        { transform: 'translateY(' + -5 * power + '%) scale(' + (1 - 0.03 * power) + ',' + (1 + 0.04 * power) + ')', offset: 0.45, easing: 'ease-in' },
        { transform: 'none' }
      ],
      { duration: beat.length * 960 }
    );
  });
  document.addEventListener('kfx:drop', function () { cheerUntil = Date.now() + 2300; });

  const audio = document.getElementById('theme-audio');
  if (audio) ['pause', 'ended'].forEach(function (name) { audio.addEventListener(name, stopDancing); });
})();
