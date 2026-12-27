/**
 * كورة في الأوت: Mini Show Hub Logic
 * Pure Vanilla JS (zero dependencies, instant load in in-app browsers)
 */
(function () {
  'use strict';

  const ICONS = {
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.7l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.6a1 1 0 0 1 1.52-.85l11 6.9a1 1 0 0 1 0 1.7l-11 6.9A1 1 0 0 1 7.5 18.4V4.6Z"/></svg>',
    pause:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.5" height="15" rx="1"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="1"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>',
    share:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/></svg>',
    archive:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    arrowLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    spark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m5.6 5.6 2.8 2.8"/><path d="m15.6 15.6 2.8 2.8"/><path d="m18.4 5.6-2.8 2.8"/><path d="m8.4 15.6-2.8 2.8"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',
    bell:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'
  };

  let lastFocusedElement = null;
  let countdownInterval = null;
  let trailerInterval = null;
  let archiveViewMode = 'pitch';
  let archiveSortMode = 'views';
  let archiveSearchQuery = '';
  let currentWatchEpisode = null;
  let latestViewsMap = {};

  function formatCompactViews(n) {
    const val = Math.max(0, Number(n) || 0);
    if (val >= 1000000) {
      return (val / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M+';
    }
    if (val >= 100000) {
      return Math.round(val / 1000) + 'K+';
    }
    return val.toLocaleString('en-US') + '+';
  }

  function createPosterFrame(ep, extraClass) {
    const frame = document.createElement('div');
    frame.className =
      'poster-frame' +
      (extraClass ? ' ' + extraClass : '') +
      (ep && ep.wideCover ? ' poster-frame--wide' : '');
    frame.dataset.fallbackTitle = (ep && ep.title) || 'كورة في الأوت';

    if (ep && ep.wideCover && ep.cover) {
      const bgImg = document.createElement('img');
      bgImg.className = 'poster-bg-blur';
      bgImg.src = ep.cover;
      bgImg.alt = '';
      bgImg.setAttribute('aria-hidden', 'true');
      bgImg.loading = 'lazy';
      bgImg.decoding = 'async';
      bgImg.addEventListener('error', function () {
        bgImg.remove();
      });
      frame.appendChild(bgImg);
    }

    const img = document.createElement('img');
    img.src = (ep && ep.cover) || '';
    img.alt = 'غلاف حلقة: ' + ((ep && ep.title) || '');
    img.loading = 'lazy';
    img.decoding = 'async';
    applyImageFallback(img, ep && ep.title);

    frame.appendChild(img);
    return frame;
  }

  function setIcon(el, iconKey) {
    if (el && ICONS[iconKey]) {
      el.innerHTML = ICONS[iconKey];
    }
  }

  function applyImageFallback(img, fallbackTitle) {
    if (!img) return;
    img.addEventListener('error', function () {
      const frame = img.closest('.poster-frame');
      if (!frame || frame.classList.contains('is-fallback')) return;
      img.remove();
      frame.classList.add('is-fallback');
      const p = document.createElement('p');
      p.className = 'poster-fallback-title';
      p.textContent = fallbackTitle || frame.dataset.fallbackTitle || 'كورة في الأوت';
      frame.appendChild(p);
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('Copy command failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = function (n) {
      return String(n).padStart(2, '0');
    };
    return pad(hours) + ':' + pad(minutes) + ':' + pad(seconds);
  }

  function renderBrand(brand) {
    if (!brand) return;

    const logoEl = document.getElementById('brand-logo');
    const bannerEl = document.getElementById('hero-banner-img');
    const badgeEl = document.getElementById('brand-badge');
    const nameEl = document.getElementById('brand-name');
    const taglineEl = document.getElementById('brand-tagline');
    const subTaglineEl = document.getElementById('brand-subtagline');

    if (logoEl && brand.logo) logoEl.src = brand.logo;
    if (bannerEl && brand.banner) {
      bannerEl.src = brand.banner;
      bannerEl.addEventListener('error', function () {
        bannerEl.style.display = 'none';
      });
    }
    if (badgeEl && brand.badge) {
      badgeEl.innerHTML =
        '<span class="badge-football" aria-hidden="true">⚽</span>';
      const badgeText = document.createTextNode(' ' + brand.badge);
      badgeEl.appendChild(badgeText);
    }
    if (nameEl && brand.name) nameEl.textContent = brand.name;
    if (taglineEl && brand.tagline) taglineEl.textContent = brand.tagline;
    if (subTaglineEl && brand.subTagline) subTaglineEl.textContent = brand.subTagline;

    const collabBtn = document.getElementById('footer-collab-btn');
    const copyEmailText = document.getElementById('copy-email-text');
    const creatorLink = document.getElementById('creator-link');
    const copyrightEl = document.getElementById('footer-copyright');

    if (collabBtn && brand.email) collabBtn.href = 'mailto:' + brand.email;
    if (copyEmailText && brand.email) copyEmailText.textContent = brand.email;
    if (creatorLink) {
      if (brand.creatorName) creatorLink.textContent = brand.creatorName;
      if (brand.creatorInstagram) creatorLink.href = brand.creatorInstagram;
    }
    if (copyrightEl && brand.name) {
      copyrightEl.textContent = '© ' + (brand.copyrightYear || '2026') + ' ' + brand.name;
    }
  }

  function renderFeaturedEpisodes(featuredEpisodes, fallbackEpisode) {
    const grid = document.getElementById('featured-episodes-grid');
    if (!grid) return;

    const list =
      Array.isArray(featuredEpisodes) && featuredEpisodes.length > 0
        ? featuredEpisodes
        : fallbackEpisode
          ? [fallbackEpisode]
          : [];
    if (list.length === 0) return;

    grid.innerHTML = '';

    list.forEach(function (ep, index) {
      if (!ep) return;

      const card = document.createElement('article');
      card.className = 'comic-card featured-card featured-card--dual';
      card.setAttribute('data-episode-id', ep.id);

      const posterCol = document.createElement('div');
      posterCol.className = 'featured-poster-col';

      const frame = document.createElement('div');
      frame.className = 'poster-frame poster-frame--featured';
      frame.dataset.fallbackTitle = ep.title;

      const img = document.createElement('img');
      img.src = ep.cover;
      img.alt = 'غلاف: ' + ep.title;
      img.loading = 'eager';
      img.decoding = 'async';
      if (index === 0) img.setAttribute('fetchpriority', 'high');
      applyImageFallback(img, ep.title);

      frame.appendChild(img);
      posterCol.appendChild(frame);

      const body = document.createElement('div');
      body.className = 'featured-body';

      const metaRow = document.createElement('div');
      metaRow.className = 'featured-meta-row';

      const badgeEl = document.createElement('span');
      badgeEl.className = 'comic-stamp comic-stamp--crimson';
      badgeEl.textContent = ep.badgeBeforeRelease || 'حلقة استثنائية';

      const livePillEl = document.createElement('span');
      livePillEl.className = 'live-status-pill';
      livePillEl.textContent = 'متاحة الآن';
      livePillEl.hidden = true;

      const viewsPillEl = document.createElement('span');
      viewsPillEl.className = 'views-counter-pill';
      viewsPillEl.setAttribute('data-featured-views', ep.id);
      viewsPillEl.hidden = true;

      metaRow.appendChild(badgeEl);
      metaRow.appendChild(livePillEl);
      metaRow.appendChild(viewsPillEl);

      const titleEl = document.createElement('h3');
      titleEl.className = 'featured-title';
      titleEl.textContent = ep.title;

      const summaryEl = document.createElement('p');
      summaryEl.className = 'featured-summary';
      summaryEl.textContent = ep.summary || '';

      const countdownBox = document.createElement('div');
      countdownBox.className = 'countdown-box';
      countdownBox.setAttribute('aria-live', 'polite');

      const countdownIcon = document.createElement('span');
      countdownIcon.className = 'countdown-icon';
      countdownIcon.setAttribute('aria-hidden', 'true');
      countdownIcon.innerHTML = ICONS.clock;

      const countdownCopy = document.createElement('div');
      countdownCopy.className = 'countdown-copy';

      const countdownLabel = document.createElement('span');
      countdownLabel.className = 'countdown-label';
      countdownLabel.textContent = 'متبقي على عرض الحلقة:';

      const countdownTimer = document.createElement('span');
      countdownTimer.className = 'countdown-timer';
      countdownTimer.dir = 'ltr';
      countdownTimer.textContent = '00:00:00';

      countdownCopy.appendChild(countdownLabel);
      countdownCopy.appendChild(countdownTimer);
      countdownBox.appendChild(countdownIcon);
      countdownBox.appendChild(countdownCopy);

      const actions = document.createElement('div');
      actions.className = 'featured-actions';

      const watchBtn = document.createElement('button');
      watchBtn.type = 'button';
      watchBtn.className = 'comic-btn comic-btn--primary featured-watch-btn';
      watchBtn.innerHTML =
        '<span class="btn-icon" aria-hidden="true">' +
        ICONS.play +
        '</span><span class="featured-cta-text">' +
        (ep.ctaBeforeRelease || 'اختر المنصة وتابع العرض') +
        '</span>';
      watchBtn.addEventListener('click', function () {
        openWatchModal(ep);
      });

      const sourcesBtn = document.createElement('button');
      sourcesBtn.type = 'button';
      sourcesBtn.className = 'comic-btn comic-btn--cream';
      sourcesBtn.innerHTML =
        '<span class="btn-icon" aria-hidden="true">' + ICONS.archive + '</span><span>مصادر الأرقام</span>';
      sourcesBtn.addEventListener('click', function () {
        openSourcesModal(ep.title, ep.sources || []);
      });

      actions.appendChild(watchBtn);
      actions.appendChild(sourcesBtn);

      body.appendChild(metaRow);
      body.appendChild(titleEl);
      body.appendChild(summaryEl);
      body.appendChild(countdownBox);
      body.appendChild(actions);

      card.appendChild(posterCol);
      card.appendChild(body);
      grid.appendChild(card);

      const ctaTextEl = watchBtn.querySelector('.featured-cta-text');
      const targetMs = Date.parse(ep.releaseIso);
      let timerHandle = null;

      function updateState() {
        const remainingMs = Number.isFinite(targetMs) ? targetMs - Date.now() : 0;
        if (remainingMs > 0) {
          badgeEl.textContent = ep.badgeBeforeRelease || 'حلقة استثنائية';
          if (ctaTextEl) ctaTextEl.textContent = ep.ctaBeforeRelease || 'اختر المنصة وتابع العرض';
          livePillEl.hidden = true;
          countdownBox.hidden = false;
          countdownTimer.textContent = formatDuration(remainingMs);
          return false;
        }
        badgeEl.textContent = ep.badgeBeforeRelease || ep.badgeAfterRelease || 'حلقة استثنائية';
        if (ctaTextEl) ctaTextEl.textContent = ep.ctaAfterRelease || 'شاهد الحلقة الآن';
        livePillEl.hidden = false;
        countdownBox.hidden = true;
        if (timerHandle) {
          clearInterval(timerHandle);
          timerHandle = null;
        }
        return true;
      }

      if (!updateState()) {
        timerHandle = setInterval(updateState, 1000);
      }
    });
  }

  function renderPlatforms(platforms) {
    const grid = document.getElementById('platforms-grid');
    if (!grid || !Array.isArray(platforms)) return;

    grid.innerHTML = '';
    platforms.forEach(function (platform) {
      const link = document.createElement('a');
      link.className = 'platform-card platform-card--' + platform.id;
      link.href = platform.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      const iconBox = document.createElement('span');
      iconBox.className = 'platform-icon-box';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = ICONS[platform.id] || ICONS.play;

      const textWrap = document.createElement('span');
      textWrap.className = 'platform-text';

      const label = document.createElement('span');
      label.className = 'platform-label';
      label.textContent = platform.label;

      const sublabel = document.createElement('span');
      sublabel.className = 'platform-sublabel';
      sublabel.textContent = platform.sublabel;

      textWrap.appendChild(label);
      textWrap.appendChild(sublabel);

      const arrow = document.createElement('span');
      arrow.className = 'platform-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = ICONS.arrowLeft;

      link.appendChild(iconBox);
      link.appendChild(textWrap);
      link.appendChild(arrow);
      grid.appendChild(link);
    });
  }

  function getEpisodeTotalViews(ep) {
    if (!ep || !ep.views || typeof ep.views !== 'object') return 0;
    const v = ep.views;
    return (
      Math.max(0, Number(v.youtube) || 0) +
      Math.max(0, Number(v.tiktok) || 0) +
      Math.max(0, Number(v.instagram) || 0) +
      Math.max(0, Number(v.facebook) || 0) +
      Math.max(0, Number(v.x) || 0)
    );
  }

  const FORMATIONS = {
    '4-4-2': { label: '4-4-2', fwd: 2, mid: 4, def: 4, gk: 1 },
    '4-3-3': { label: '4-3-3', fwd: 3, mid: 3, def: 4, gk: 1 },
    '3-5-2': { label: '3-5-2', fwd: 2, mid: 5, def: 3, gk: 1 }
  };
  let activeFormation = '4-4-2';

  function isWhistleMuted() {
    try {
      return localStorage.getItem('korafielout_whistle_muted') === '1';
    } catch (_) {
      return false;
    }
  }

  function playRefereeWhistle() {
    if (isWhistleMuted()) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2650, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(2880, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(2520, ctx.currentTime + 0.24);

      lfo.frequency.value = 34;
      lfoGain.gain.value = 90;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.075, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      lfo.start();
      osc.stop(ctx.currentTime + 0.27);
      lfo.stop(ctx.currentTime + 0.27);
    } catch (_) {}
  }

  function computeEpisodeOvr(ep) {
    const views = getEpisodeTotalViews(ep);
    if (views <= 0) {
      return { ovr: null, isNew: true, tier: 'new' };
    }
    const stats = ep && ep.stats && typeof ep.stats === 'object' ? ep.stats : null;
    const engagement = stats
      ? Math.max(0, Number(stats.likes) || 0) +
        Math.max(0, Number(stats.comments) || 0) * 2 +
        Math.max(0, Number(stats.shares) || 0) * 3 +
        Math.max(0, Number(stats.saves) || 0) * 3
      : 0;

    let ovr = 64;
    if (views >= 500000) {
      ovr = 95 + Math.min(4, Math.floor((views - 500000) / 150000));
    } else if (views >= 200000) {
      ovr = 90 + Math.min(4, Math.floor((views - 200000) / 75000));
    } else if (views >= 50000) {
      ovr = 84 + Math.min(5, Math.floor((views - 50000) / 30000));
    } else if (views >= 10000) {
      ovr = 78 + Math.min(5, Math.floor((views - 10000) / 8000));
    } else if (views >= 3000) {
      ovr = 72 + Math.min(5, Math.floor((views - 3000) / 1400));
    } else {
      ovr = 66 + Math.min(5, Math.floor(views / 600));
    }

    if (engagement >= 5000) ovr = Math.min(99, ovr + 1);
    const tier = ovr >= 90 ? 'icon' : ovr >= 80 ? 'gold' : ovr >= 70 ? 'silver' : 'bronze';
    return { ovr: ovr, isNew: false, tier: tier };
  }

  function renderSportsTicker(data, viewsMap) {
    const track = document.getElementById('sports-ticker-track');
    if (!track || !data) return;

    const episodes = Array.isArray(data.episodes) ? data.episodes : [];
    const map = viewsMap && typeof viewsMap === 'object' ? viewsMap : {};
    let totalViews = 0;
    let topEp = null;
    let topEpViews = 0;

    episodes.forEach(function (ep) {
      if (!ep || !ep.id) return;
      const entry = map[ep.id];
      const v = entry && entry.total > 0 ? entry.total : getEpisodeTotalViews(ep);
      totalViews += v;
      if (v > topEpViews) {
        topEpViews = v;
        topEp = ep;
      }
    });

    const items = [];
    if (totalViews > 0) {
      items.push(
        '🏆 كورة في الأوت يتخطى ' +
          formatCompactViews(totalViews) +
          ' مشاهدة عبر المنصات — شكراً يا كشّافين!'
      );
    }

    const spotlightIds = data.spotlights || {};
    const longEp = episodes.find(function (e) {
      return e.id === spotlightIds.longId;
    });
    const shortEp = episodes.find(function (e) {
      return e.id === spotlightIds.shortId;
    });

    if (longEp) {
      items.push(
        '🎬 الحلقة الطويلة الخاصة متاحة الآن: ' +
          longEp.title +
          (longEp.duration ? ' (' + longEp.duration + ')' : '')
      );
    }
    if (shortEp) {
      items.push('🆕 أحدث حلقة قصيرة: ' + shortEp.title);
    }
    if (topEp && topEpViews > 0) {
      items.push(
        '🔥 الأكثر مشاهدة: "' +
          topEp.title.split('|')[0].trim() +
          '" تتخطى ' +
          formatCompactViews(topEpViews) +
          ' مشاهدة!'
      );
    }
    items.push('⚽ حلقة جديدة كل سبت وثلاثاء الساعة 6:00 مساءً بتوقيت القاهرة');

    track.innerHTML = '';
    const doubled = items.concat(items);
    doubled.forEach(function (text) {
      const span = document.createElement('span');
      span.className = 'ticker-item';
      span.textContent = text;
      track.appendChild(span);
    });
  }

  function setupSpotlights(data) {
    const episodes = (data && Array.isArray(data.episodes)) ? data.episodes : [];
    const byId = {};
    episodes.forEach(function (ep) {
      if (ep && ep.id) byId[ep.id] = ep;
    });

    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const iconKey = el.getAttribute('data-icon');
      if (iconKey && ICONS[iconKey]) {
        el.innerHTML = ICONS[iconKey];
      }
    });

    document.querySelectorAll('[data-watch-ep]').forEach(function (el) {
      el.addEventListener('click', function () {
        const epId = el.getAttribute('data-watch-ep');
        if (epId && byId[epId]) {
          openWatchModal(byId[epId]);
        }
      });
    });

    document.querySelectorAll('[data-sources-ep]').forEach(function (el) {
      el.addEventListener('click', function () {
        const epId = el.getAttribute('data-sources-ep');
        if (epId && byId[epId]) {
          openSourcesModal(byId[epId].title, byId[epId].sources || []);
        }
      });
    });
  }

  function buildPitchEpisodeCard(ep, posLabel, featuredEpisode, isFeaturedReleased, isMotm) {
    const rating = computeEpisodeOvr(ep);
    const card = document.createElement('article');
    card.className =
      'comic-card pitch-player-card pitch-card--' +
      rating.tier +
      (isMotm ? ' pitch-player-card--motm' : '');
    card.setAttribute('data-ep-id', ep.id);

    const ovrChip = document.createElement('span');
    ovrChip.className = 'ovr-chip';
    if (rating.isNew) {
      ovrChip.title = 'حلقة جديدة — المشاهدات قيد التحديث';
      ovrChip.innerHTML =
        '<span class="ovr-chip-num">🆕</span><span class="ovr-chip-pos">جديد</span>';
    } else {
      ovrChip.title = 'تقييم الحلقة (OVR): ' + rating.ovr + ' من 99';
      ovrChip.innerHTML =
        '<span class="ovr-chip-num">' +
        rating.ovr +
        '</span><span class="ovr-chip-pos">' +
        posLabel +
        '</span>';
    }
    card.appendChild(ovrChip);

    if (isMotm) {
      const motmChip = document.createElement('span');
      motmChip.className = 'motm-chip';
      motmChip.textContent = '⭐ رجل المباراة';
      card.appendChild(motmChip);
    }

    const posterBtn = document.createElement('button');
    posterBtn.type = 'button';
    posterBtn.className = 'episode-poster-wrap pitch-poster-wrap';
    posterBtn.setAttribute('aria-label', 'اختر منصة مشاهدة: ' + ep.title);
    posterBtn.addEventListener('click', function () {
      openWatchModal(ep);
    });

    posterBtn.appendChild(createPosterFrame(ep, ''));

    const body = document.createElement('div');
    body.className = 'pitch-player-body';

    if (ep.badge) {
      const badge = document.createElement('span');
      badge.className = 'comic-stamp comic-stamp--crimson episode-card-badge pitch-badge';
      badge.setAttribute('data-episode-badge', ep.id);
      if (featuredEpisode && ep.id === featuredEpisode.id && isFeaturedReleased) {
        badge.textContent = featuredEpisode.badgeAfterRelease || 'متاحة الآن';
      } else {
        badge.textContent = ep.badge;
      }
      body.appendChild(badge);
    }

    const title = document.createElement('h3');
    title.className = 'pitch-player-title';
    title.textContent = ep.title;

    const totalEpViews = getEpisodeTotalViews(ep);
    let heatChip = null;
    if (totalEpViews >= 100000) {
      heatChip = document.createElement('span');
      heatChip.className = 'heat-chip';
      heatChip.textContent = '🔥 مولّعة';
    } else if (totalEpViews >= 20000) {
      heatChip = document.createElement('span');
      heatChip.className = 'heat-chip';
      heatChip.textContent = '⚡ ترند';
    }

    const viewsPill = document.createElement('span');
    viewsPill.className = 'views-counter-pill views-counter-pill--compact pitch-views-pill';
    viewsPill.setAttribute('data-episode-views', ep.id);
    if (totalEpViews <= 0) {
      viewsPill.classList.add('is-new-pill');
      viewsPill.textContent = '🆕 نازلة حالا';
      viewsPill.hidden = false;
    } else {
      viewsPill.hidden = true;
    }

    const actions = document.createElement('div');
    actions.className = 'pitch-player-actions';

    const watchBtn = document.createElement('button');
    watchBtn.type = 'button';
    watchBtn.className = 'comic-btn comic-btn--gold pitch-action-btn';
    watchBtn.innerHTML =
      '<span class="btn-icon" aria-hidden="true">' + ICONS.play + '</span><span>شاهد</span>';
    watchBtn.addEventListener('click', function () {
      openWatchModal(ep);
    });

    const sourcesBtn = document.createElement('button');
    sourcesBtn.type = 'button';
    sourcesBtn.className = 'comic-btn comic-btn--cream pitch-action-btn';
    sourcesBtn.innerHTML =
      '<span class="btn-icon" aria-hidden="true">' + ICONS.archive + '</span><span>المصادر</span>';
    sourcesBtn.addEventListener('click', function () {
      openSourcesModal(ep.title, ep.sources || []);
    });

    actions.appendChild(watchBtn);
    actions.appendChild(sourcesBtn);

    body.appendChild(title);
    if (heatChip) body.appendChild(heatChip);
    body.appendChild(viewsPill);
    body.appendChild(actions);

    card.appendChild(posterBtn);
    card.appendChild(body);
    return card;
  }

  function setupArchiveToolbar(data) {
    const toolbar = document.getElementById('archive-toolbar');
    if (!toolbar || !data || !Array.isArray(data.episodes)) return;

    toolbar.innerHTML = '';

    const searchWrap = document.createElement('div');
    searchWrap.className = 'archive-search-wrap';

    const searchInput = document.createElement('input');
    searchInput.id = 'archive-search-input';
    searchInput.type = 'search';
    searchInput.className = 'form-input archive-search-input';
    searchInput.placeholder = 'ابحث عن حلقة أو لاعب...';
    searchInput.setAttribute('aria-label', 'بحث في أرشيف الحلقات');
    searchInput.value = archiveSearchQuery;
    searchInput.addEventListener('input', function () {
      archiveSearchQuery = (searchInput.value || '').trim();
      renderEpisodes(data.episodes, data.featuredEpisode);
    });
    searchWrap.appendChild(searchInput);

    const controlsGroup = document.createElement('div');
    controlsGroup.className = 'archive-toolbar-controls';

    const sortGroup = document.createElement('div');
    sortGroup.className = 'archive-segmented';
    sortGroup.setAttribute('role', 'group');
    sortGroup.setAttribute('aria-label', 'ترتيب الحلقات');

    const viewGroup = document.createElement('div');
    viewGroup.className = 'archive-segmented';
    viewGroup.setAttribute('role', 'group');
    viewGroup.setAttribute('aria-label', 'طريقة عرض الأرشيف');

    function syncActiveButtons() {
      sortGroup.querySelectorAll('button').forEach(function (btn) {
        const active = btn.dataset.sort === archiveSortMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      viewGroup.querySelectorAll('button').forEach(function (btn) {
        const active = btn.dataset.view === archiveViewMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    [
      { id: 'views', label: 'الأكثر مشاهدة' },
      { id: 'newest', label: 'الأحدث' }
    ].forEach(function (item) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-seg-btn';
      btn.dataset.sort = item.id;
      btn.textContent = item.label;
      btn.addEventListener('click', function () {
        if (archiveSortMode === item.id) return;
        archiveSortMode = item.id;
        syncActiveButtons();
        renderEpisodes(data.episodes, data.featuredEpisode);
      });
      sortGroup.appendChild(btn);
    });

    [
      { id: 'pitch', label: '⚽ ملعب' },
      { id: 'grid', label: '📋 شبكة' }
    ].forEach(function (item) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-seg-btn';
      btn.dataset.view = item.id;
      btn.textContent = item.label;
      btn.addEventListener('click', function () {
        if (archiveViewMode === item.id) return;
        archiveViewMode = item.id;
        syncActiveButtons();
        renderEpisodes(data.episodes, data.featuredEpisode);
      });
      viewGroup.appendChild(btn);
    });

    syncActiveButtons();
    controlsGroup.appendChild(sortGroup);
    controlsGroup.appendChild(viewGroup);

    toolbar.appendChild(searchWrap);
    toolbar.appendChild(controlsGroup);
  }

  function buildLongEpisodeCard(ep) {
    const rating = computeEpisodeOvr(ep);
    const totalEpViews = getEpisodeTotalViews(ep);
    const card = document.createElement('article');
    card.className = 'comic-card long-archive-card pitch-card--' + rating.tier;
    card.setAttribute('data-ep-id', ep.id);

    const thumbBtn = document.createElement('button');
    thumbBtn.type = 'button';
    thumbBtn.className = 'long-archive-thumb-btn';
    thumbBtn.setAttribute('aria-label', 'اختر منصة مشاهدة: ' + ep.title);
    thumbBtn.addEventListener('click', function () {
      openWatchModal(ep);
    });

    const thumbFrame = document.createElement('div');
    thumbFrame.className = 'long-archive-thumb-frame';

    const img = document.createElement('img');
    img.className = 'long-archive-thumb-img';
    img.src = ep.cover || '';
    img.alt = 'غلاف حلقة: ' + (ep.title || '');
    img.loading = 'lazy';
    img.decoding = 'async';
    thumbFrame.appendChild(img);

    const scrim = document.createElement('div');
    scrim.className = 'long-archive-thumb-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    thumbFrame.appendChild(scrim);

    const playOverlay = document.createElement('span');
    playOverlay.className = 'long-archive-play-btn';
    playOverlay.setAttribute('aria-hidden', 'true');
    playOverlay.innerHTML = ICONS.play;
    thumbFrame.appendChild(playOverlay);

    const ovrChip = document.createElement('span');
    ovrChip.className = 'ovr-chip';
    if (rating.isNew) {
      ovrChip.title = 'حلقة طويلة جديدة — المشاهدات قيد التحديث';
      ovrChip.innerHTML =
        '<span class="ovr-chip-num">🆕</span><span class="ovr-chip-pos">جديد</span>';
    } else {
      ovrChip.title = 'تقييم الحلقة (OVR): ' + rating.ovr + ' من 99';
      ovrChip.innerHTML =
        '<span class="ovr-chip-num">' + rating.ovr + '</span><span class="ovr-chip-pos">طويلة</span>';
    }
    thumbFrame.appendChild(ovrChip);

    if (ep.duration) {
      const durPill = document.createElement('span');
      durPill.className = 'long-archive-duration-pill';
      durPill.dir = 'ltr';
      durPill.textContent = ep.duration;
      thumbFrame.appendChild(durPill);
    }

    thumbBtn.appendChild(thumbFrame);

    const body = document.createElement('div');
    body.className = 'long-archive-body';

    const metaRow = document.createElement('div');
    metaRow.className = 'long-archive-meta';

    const badge = document.createElement('span');
    badge.className = 'comic-stamp comic-stamp--gold long-archive-badge';
    badge.textContent = ep.badge || 'حلقة طويلة خاصة';
    metaRow.appendChild(badge);

    if (totalEpViews >= 100000) {
      const heatChip = document.createElement('span');
      heatChip.className = 'heat-chip';
      heatChip.textContent = '🔥 مولّعة';
      metaRow.appendChild(heatChip);
    } else if (totalEpViews >= 20000) {
      const heatChip = document.createElement('span');
      heatChip.className = 'heat-chip';
      heatChip.textContent = '⚡ ترند';
      metaRow.appendChild(heatChip);
    }

    const viewsPill = document.createElement('span');
    viewsPill.className = 'views-counter-pill views-counter-pill--compact';
    viewsPill.setAttribute('data-episode-views', ep.id);
    if (totalEpViews <= 0) {
      viewsPill.classList.add('is-new-pill');
      viewsPill.textContent = '🆕 نازلة حالا';
      viewsPill.hidden = false;
    } else {
      viewsPill.hidden = true;
    }
    metaRow.appendChild(viewsPill);

    const title = document.createElement('h3');
    title.className = 'long-archive-title';
    title.textContent = ep.title;

    body.appendChild(metaRow);
    body.appendChild(title);

    if (ep.summary) {
      const summary = document.createElement('p');
      summary.className = 'long-archive-summary';
      summary.textContent = ep.summary;
      body.appendChild(summary);
    }

    const actions = document.createElement('div');
    actions.className = 'long-archive-actions';

    const watchBtn = document.createElement('button');
    watchBtn.type = 'button';
    watchBtn.className = 'comic-btn comic-btn--primary';
    watchBtn.innerHTML =
      '<span class="btn-icon" aria-hidden="true">' + ICONS.play + '</span><span>شاهد الحلقة</span>';
    watchBtn.addEventListener('click', function () {
      openWatchModal(ep);
    });

    const sourcesBtn = document.createElement('button');
    sourcesBtn.type = 'button';
    sourcesBtn.className = 'comic-btn comic-btn--cream';
    sourcesBtn.innerHTML =
      '<span class="btn-icon" aria-hidden="true">' + ICONS.archive + '</span><span>مصادر الأرقام</span>';
    sourcesBtn.addEventListener('click', function () {
      openSourcesModal(ep.title, ep.sources || []);
    });

    actions.appendChild(watchBtn);
    actions.appendChild(sourcesBtn);
    body.appendChild(actions);

    card.appendChild(thumbBtn);
    card.appendChild(body);
    return card;
  }

  function buildLongArchiveSection(longEpisodes) {
    const section = document.createElement('div');
    section.className = 'long-archive-section';

    const header = document.createElement('div');
    header.className = 'long-archive-header';

    const left = document.createElement('div');
    left.className = 'pitch-title-side';
    left.innerHTML =
      '<span class="comic-stamp comic-stamp--gold">🎬 الحلقات الطويلة</span>' +
      '<span class="tactical-pitch-subtitle">حلقات يوتيوب المطوّلة (<bdi dir="ltr">16:9</bdi>)</span>';

    const count = document.createElement('span');
    count.className = 'long-archive-count';
    count.textContent =
      longEpisodes.length === 1 ? 'حلقة واحدة' : longEpisodes.length + ' حلقات';

    header.appendChild(left);
    header.appendChild(count);
    section.appendChild(header);

    const gridEl = document.createElement('div');
    gridEl.className =
      'long-archive-grid' + (longEpisodes.length === 1 ? ' long-archive-grid--single' : '');
    longEpisodes.forEach(function (ep) {
      gridEl.appendChild(buildLongEpisodeCard(ep));
    });
    section.appendChild(gridEl);

    return section;
  }

  function renderEpisodes(episodes, featuredEpisode) {
    const grid = document.getElementById('episodes-grid');
    if (!grid || !Array.isArray(episodes)) return;

    const targetMs = featuredEpisode ? Date.parse(featuredEpisode.releaseIso) : 0;
    const isFeaturedReleased = !Number.isFinite(targetMs) || Date.now() >= targetMs;

    const query = archiveSearchQuery.toLowerCase();
    const filtered = query
      ? episodes.filter(function (ep) {
          const hay = [
            ep.title || '',
            ep.summary || '',
            ep.badge || '',
            Array.isArray(ep.pills) ? ep.pills.join(' ') : ''
          ]
            .join(' ')
            .toLowerCase();
          return hay.indexOf(query) !== -1;
        })
      : episodes.slice();

    const useGridMode = Boolean(query) || archiveViewMode === 'grid';

    if (useGridMode) {
      const list = filtered.slice();
      if (archiveSortMode === 'views') {
        list.sort(function (a, b) {
          return getEpisodeTotalViews(b) - getEpisodeTotalViews(a);
        });
      }

      const shortList = list.filter(function (e) {
        return e.format !== 'long';
      });
      const longList = list.filter(function (e) {
        return e.format === 'long';
      });

      grid.innerHTML = '';
      grid.className = 'archive-grid-shell';

      if (list.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'comic-card archive-empty-state';
        const msg = document.createElement('p');
        msg.textContent = 'مفيش حلقات مطابقة لبحثك "' + archiveSearchQuery + '".';
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'comic-btn comic-btn--gold';
        resetBtn.textContent = 'مسح البحث';
        resetBtn.addEventListener('click', function () {
          archiveSearchQuery = '';
          const inp = document.getElementById('archive-search-input');
          if (inp) inp.value = '';
          renderEpisodes(episodes, featuredEpisode);
        });
        empty.appendChild(msg);
        empty.appendChild(resetBtn);
        grid.appendChild(empty);
        return;
      }

      if (shortList.length > 0) {
        const shortGrid = document.createElement('div');
        shortGrid.className = 'archive-cards-grid';
        shortList.forEach(function (ep, idx) {
          const isMotm = archiveSortMode === 'views' && !query && idx === 0 && getEpisodeTotalViews(ep) > 0;
          const card = buildPitchEpisodeCard(ep, 'حلقة', featuredEpisode, isFeaturedReleased, isMotm);
          card.classList.add('archive-grid-card');
          shortGrid.appendChild(card);
        });
        grid.appendChild(shortGrid);
      }

      if (longList.length > 0) {
        grid.appendChild(buildLongArchiveSection(longList));
      }

      if (Object.keys(latestViewsMap).length > 0) {
        applyEpisodeViewsMap(latestViewsMap, featuredEpisode);
      }
      return;
    }

    // Separate pure 9:16 short episodes for the Tactical Pitch & 16:9 long-form episodes for the shelf
    const shortEpisodes = episodes.filter(function (e) {
      return e.format !== 'long';
    });
    const longEpisodes = episodes.filter(function (e) {
      return e.format === 'long';
    });

    const sorted = shortEpisodes.slice();
    if (archiveSortMode === 'views') {
      sorted.sort(function (a, b) {
        const diff = getEpisodeTotalViews(b) - getEpisodeTotalViews(a);
        if (diff !== 0) return diff;
        if (featuredEpisode && a.id === featuredEpisode.id) return -1;
        if (featuredEpisode && b.id === featuredEpisode.id) return 1;
        return 0;
      });

      // Pin up to 2 newly released short episodes (pinnedInXI) inside Starting XI without duplicating or exceeding 11
      if (sorted.length > 11) {
        const pinnedIds = sorted
          .filter(function (e) {
            return e.pinnedInXI || (featuredEpisode && e.id === featuredEpisode.id);
          })
          .slice(0, 2)
          .map(function (e) {
            return e.id;
          });

        const needsMove = [];
        for (let i = sorted.length - 1; i >= 11; i -= 1) {
          if (pinnedIds.indexOf(sorted[i].id) !== -1) {
            needsMove.unshift(sorted.splice(i, 1)[0]);
          }
        }
        if (needsMove.length > 0) {
          const insertAt = Math.max(0, 11 - needsMove.length);
          Array.prototype.splice.apply(sorted, [insertAt, 0].concat(needsMove));
        }
      }
    }

    const sortedLong = longEpisodes.slice();
    if (archiveSortMode === 'views') {
      sortedLong.sort(function (a, b) {
        return getEpisodeTotalViews(b) - getEpisodeTotalViews(a);
      });
    }

    const startingXI = sorted.slice(0, 11);
    const bench = sorted.slice(11);
    const fmt = FORMATIONS[activeFormation] || FORMATIONS['4-4-2'];

    const fwdEnd = fmt.fwd;
    const midEnd = fwdEnd + fmt.mid;
    const defEnd = midEnd + fmt.def;

    const rows = [
      { key: 'fwd', cssMod: fmt.fwd === 3 ? ' pitch-row--fwd-3' : '', items: startingXI.slice(0, fwdEnd), pos: 'مهاجم' },
      { key: 'mid', cssMod: fmt.mid === 3 ? ' pitch-row--mid-3' : fmt.mid === 5 ? ' pitch-row--mid-5' : '', items: startingXI.slice(fwdEnd, midEnd), pos: 'وسط' },
      { key: 'def', cssMod: fmt.def === 3 ? ' pitch-row--def-3' : '', items: startingXI.slice(midEnd, defEnd), pos: 'دفاع' },
      { key: 'gk', cssMod: '', items: startingXI.slice(defEnd, defEnd + fmt.gk), pos: 'حارس' }
    ];

    grid.innerHTML = '';
    grid.className = 'tactical-arena';

    // Pitch Column (interactive formation)
    const pitch = document.createElement('div');
    pitch.className = 'tactical-pitch';

    const pitchHeader = document.createElement('div');
    pitchHeader.className = 'tactical-pitch-header';

    const titleSide = document.createElement('div');
    titleSide.className = 'pitch-title-side';
    const sortSubtitle =
      archiveSortMode === 'newest' ? 'مرتب حسب الأحدث' : 'مرتب حسب الأكثر مشاهدة';
    titleSide.innerHTML =
      '<span class="comic-stamp comic-stamp--gold">تشكيل <bdi dir="ltr">' + fmt.label + '</bdi></span>' +
      '<span class="tactical-pitch-subtitle">' + sortSubtitle + '</span>';

    const controlsBar = document.createElement('div');
    controlsBar.className = 'pitch-controls-bar';

    const switcher = document.createElement('div');
    switcher.className = 'formation-switcher';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'تبديل خطة الملعب');

    Object.keys(FORMATIONS).forEach(function (fKey) {
      const fBtn = document.createElement('button');
      fBtn.type = 'button';
      fBtn.className = 'formation-btn' + (activeFormation === fKey ? ' is-active' : '');
      fBtn.textContent = fKey;
      fBtn.addEventListener('click', function () {
        if (activeFormation === fKey) return;
        activeFormation = fKey;
        playRefereeWhistle();
        renderEpisodes(episodes, featuredEpisode);
      });
      switcher.appendChild(fBtn);
    });

    const rouletteBtn = document.createElement('button');
    rouletteBtn.type = 'button';
    rouletteBtn.className = 'comic-btn comic-btn--crimson pitch-roulette-btn';
    rouletteBtn.textContent = '🎲 فاجئني بحلقة!';
    rouletteBtn.addEventListener('click', function () {
      const cards = Array.from(pitch.querySelectorAll('.pitch-player-card'));
      if (!cards.length) return;
      rouletteBtn.disabled = true;
      let step = 0;
      const totalSteps = 10;
      let currentIdx = -1;

      function spin() {
        cards.forEach(function (c) {
          c.classList.remove('is-roulette-active');
        });
        currentIdx = Math.floor(Math.random() * cards.length);
        const picked = cards[currentIdx];
        picked.classList.add('is-roulette-active');
        picked.scrollIntoView({ behavior: 'smooth', block: 'center' });
        step += 1;
        if (step < totalSteps) {
          setTimeout(spin, 80 + step * 18);
        } else {
          playRefereeWhistle();
          rouletteBtn.disabled = false;
          const epId = picked.getAttribute('data-ep-id');
          const pickedEp = startingXI.find(function (e) {
            return e.id === epId;
          });
          setTimeout(function () {
            picked.classList.remove('is-roulette-active');
            if (pickedEp) openWatchModal(pickedEp);
          }, 550);
        }
      }
      spin();
    });

    const muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.className = 'whistle-mute-btn';
    muteBtn.title = 'تشغيل / كتم صفارة الحكم';
    muteBtn.textContent = isWhistleMuted() ? '🔇' : '🔊';
    muteBtn.addEventListener('click', function () {
      const nextMuted = !isWhistleMuted();
      try {
        localStorage.setItem('korafielout_whistle_muted', nextMuted ? '1' : '0');
      } catch (_) {}
      muteBtn.textContent = nextMuted ? '🔇' : '🔊';
      if (!nextMuted) playRefereeWhistle();
    });

    controlsBar.appendChild(switcher);
    controlsBar.appendChild(rouletteBtn);
    controlsBar.appendChild(muteBtn);

    pitchHeader.appendChild(titleSide);
    pitchHeader.appendChild(controlsBar);
    pitch.appendChild(pitchHeader);

    const pitchMarkings = document.createElement('div');
    pitchMarkings.className = 'tactical-pitch-markings';
    pitchMarkings.setAttribute('aria-hidden', 'true');
    pitch.appendChild(pitchMarkings);

    let motmId = '';
    let maxShortViews = 0;
    shortEpisodes.forEach(function (ep) {
      const v = getEpisodeTotalViews(ep);
      if (v > maxShortViews) {
        maxShortViews = v;
        motmId = ep.id;
      }
    });
    rows.forEach(function (row) {
      if (!row.items.length) return;
      const rowEl = document.createElement('div');
      rowEl.className = 'pitch-row pitch-row--' + row.key + row.cssMod;
      row.items.forEach(function (ep, idx) {
        const posLabel =
          row.key === 'fwd' ? row.pos + ' #' + (idx + 1) : row.pos;
        rowEl.appendChild(
          buildPitchEpisodeCard(ep, posLabel, featuredEpisode, isFeaturedReleased, ep.id === motmId)
        );
      });
      pitch.appendChild(rowEl);
    });

    // Sideline Column: Coach + Bench
    const sideline = document.createElement('aside');
    sideline.className = 'tactical-sideline';

    const coachCard = document.createElement('div');
    coachCard.className = 'comic-card coach-card';
    coachCard.innerHTML =
      '<span class="comic-stamp comic-stamp--crimson coach-stamp">المدير الفني</span>' +
      '<img src="assets/logo.png" alt="المدير الفني كورة في الأوت" class="coach-avatar" />' +
      '<h3 class="coach-name">كورة في الأوت</h3>' +
      '<p class="coach-note">التشكيل بيتحدد بالأرقام والمشاهدات.. وكل حلقة جديدة بتدخل تنافس على مكان أساسي!</p>';
    sideline.appendChild(coachCard);

    const benchCard = document.createElement('div');
    benchCard.className = 'comic-card bench-card';
    const benchTitle = document.createElement('div');
    benchTitle.className = 'bench-header';
    benchTitle.innerHTML =
      '<span class="comic-stamp comic-stamp--gold">دكة البدلاء</span>' +
      '<span class="bench-count">' + bench.length + ' حلقات</span>';
    benchCard.appendChild(benchTitle);

    if (bench.length > 0) {
      const benchList = document.createElement('div');
      benchList.className = 'bench-list';
      bench.forEach(function (ep) {
        benchList.appendChild(
          buildPitchEpisodeCard(ep, 'بديل', featuredEpisode, isFeaturedReleased)
        );
      });
      benchCard.appendChild(benchList);
    } else {
      const emptyBench = document.createElement('p');
      emptyBench.className = 'bench-empty';
      emptyBench.textContent =
        'الدكة جاهزة! مع نشر حلقات إضافية، الحلقات الأقل مشاهدة بتتحول أوتوماتيك هنا على دكة البدلاء.';
      benchCard.appendChild(emptyBench);
    }

    sideline.appendChild(benchCard);
    grid.appendChild(pitch);
    grid.appendChild(sideline);

    if (sortedLong.length > 0) {
      grid.appendChild(buildLongArchiveSection(sortedLong));
    }

    if (Object.keys(latestViewsMap).length > 0) {
      applyEpisodeViewsMap(latestViewsMap, featuredEpisode);
    }
  }

  /* ==========================================================================
     Watch Platform Picker Modal (#watch-modal)
     ========================================================================== */

  const WATCH_PLATFORMS = [
    { id: 'youtube', label: 'يوتيوب' },
    { id: 'tiktok', label: 'تيك توك' },
    { id: 'instagram', label: 'إنستجرام' },
    { id: 'facebook', label: 'فيسبوك' },
    { id: 'x', label: 'منصة X' }
  ];

  function openWatchModal(episode) {
    if (!episode) return;
    currentWatchEpisode = episode;
    const titleEl = document.getElementById('watch-modal-title');
    const thumbEl = document.getElementById('watch-modal-thumb');
    const listEl = document.getElementById('watch-platforms-list');
    const sourcesBtn = document.getElementById('watch-modal-sources-btn');
    if (!titleEl || !listEl) return;

    titleEl.textContent = episode.title || 'اختر المنصة';

    if (thumbEl) {
      thumbEl.classList.toggle('watch-modal-thumb--wide', Boolean(episode.wideCover));
      thumbEl.removeAttribute('src');
      if (episode.cover) {
        thumbEl.alt = episode.title || '';
        thumbEl.src = episode.cover;
        thumbEl.hidden = false;
      } else {
        thumbEl.hidden = true;
      }
    }

    if (sourcesBtn) {
      sourcesBtn.hidden = false;
    }

    listEl.innerHTML = '';
    const links = episode.links || {};

    WATCH_PLATFORMS.forEach(function (platform) {
      const url = typeof links[platform.id] === 'string' ? links[platform.id].trim() : '';
      if (!url) return;

      const link = document.createElement('a');
      link.className = 'watch-platform-btn watch-platform-btn--' + platform.id;
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      const iconBox = document.createElement('span');
      iconBox.className = 'platform-icon-box';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = ICONS[platform.id] || ICONS.play;

      const label = document.createElement('span');
      label.className = 'watch-platform-label';
      label.textContent = 'مشاهدة على ' + platform.label;

      const arrow = document.createElement('span');
      arrow.className = 'platform-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = ICONS.arrowLeft;

      link.appendChild(iconBox);
      link.appendChild(label);
      link.appendChild(arrow);
      listEl.appendChild(link);
    });

    openModal('watch-modal');
  }

  /* ==========================================================================
     Hall of Fame ("لوحة شرف الكشّافين")
     ========================================================================== */

  function openSuggestFlow(brand) {
    if (brand && brand.suggestFormUrl) {
      window.open(brand.suggestFormUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const feedback = document.getElementById('suggest-feedback');
    if (feedback) {
      feedback.hidden = true;
      feedback.classList.remove('is-error');
    }
    openModal('suggest-modal');
  }

  function renderHallOfFame(items, brand, episodes, featuredEpisode) {
    const grid = document.getElementById('hall-of-fame-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const list = Array.isArray(items) ? items : [];
    const allEpisodes = Array.isArray(episodes) ? episodes : [];

    list.forEach(function (item) {
      const card = document.createElement('article');
      card.className = 'comic-card hof-card';

      const topRow = document.createElement('div');
      topRow.className = 'hof-card-top';

      const identity = document.createElement('div');
      identity.className = 'hof-identity';

      if (item.profileUrl) {
        const nameLink = document.createElement('a');
        nameLink.className = 'hof-name hof-name-link';
        nameLink.href = item.profileUrl;
        nameLink.target = '_blank';
        nameLink.rel = 'noopener noreferrer';
        nameLink.textContent = item.name;
        identity.appendChild(nameLink);
      } else {
        const nameSpan = document.createElement('span');
        nameSpan.className = 'hof-name';
        nameSpan.textContent = item.name;
        identity.appendChild(nameSpan);
      }

      if (item.handle) {
        const handleEl = document.createElement('span');
        handleEl.className = 'hof-handle';
        handleEl.setAttribute('dir', 'ltr');
        handleEl.textContent = item.handle;
        identity.appendChild(handleEl);
      }

      const badges = document.createElement('div');
      badges.className = 'hof-badges';

      const rankStamp = document.createElement('span');
      rankStamp.className = 'comic-stamp comic-stamp--gold';
      rankStamp.textContent =
        item.rank || (Number(item.episodeCount) >= 2 ? 'كبير الكشّافين' : 'كشّاف حلقة');
      badges.appendChild(rankStamp);

      if (item.platformLabel) {
        const platformPill = document.createElement('span');
        platformPill.className = 'hof-platform-pill';
        const iconSvg = ICONS[item.platform] || ICONS.spark;
        platformPill.innerHTML = iconSvg;
        const pText = document.createElement('span');
        pText.textContent = item.platformLabel;
        platformPill.appendChild(pText);
        badges.appendChild(platformPill);
      }

      topRow.appendChild(identity);
      topRow.appendChild(badges);
      card.appendChild(topRow);

      if (item.quote) {
        const quote = document.createElement('blockquote');
        quote.className = 'hof-quote';
        quote.textContent = '"' + item.quote + '"';
        card.appendChild(quote);
      }

      if (item.episodeTitle) {
        const epBtn = document.createElement('button');
        epBtn.type = 'button';
        epBtn.className = 'hof-episode-link';
        epBtn.innerHTML = ICONS.play;
        const epText = document.createElement('span');
        epText.textContent = 'حلقة: ' + item.episodeTitle;
        epBtn.appendChild(epText);

        const targetEpisode =
          allEpisodes.find(function (ep) {
            return ep.id === item.episodeId;
          }) || featuredEpisode;

        epBtn.addEventListener('click', function () {
          if (targetEpisode) {
            openWatchModal(targetEpisode);
          }
        });
        card.appendChild(epBtn);
      }

      grid.appendChild(card);
    });

    const ctaCard = document.createElement('article');
    ctaCard.className = 'hof-cta-card';

    const ctaStamp = document.createElement('span');
    ctaStamp.className = 'comic-stamp comic-stamp--crimson';
    ctaStamp.textContent = 'شارك في الإعداد';

    const ctaTitle = document.createElement('h3');
    ctaTitle.className = 'hof-cta-title';
    ctaTitle.textContent = 'المكان الجاي باسمك؟';

    const ctaDesc = document.createElement('p');
    ctaDesc.className = 'hof-cta-desc';
    ctaDesc.textContent =
      'عندك لاعب شايف أرقامه محتاجة مراجعة أو مقارنة كروية حابب نحسمها بالأرقام؟ ابعتلنا فكرتك وإذا تحولت لحلقة ينزل اسمك هنا.';

    const ctaBtn = document.createElement('button');
    ctaBtn.type = 'button';
    ctaBtn.id = 'open-suggest-btn';
    ctaBtn.className = 'comic-btn comic-btn--crimson';
    ctaBtn.innerHTML =
      '<span class="btn-icon" aria-hidden="true">' + ICONS.spark + '</span><span>اقترح موضوع أو لاعب</span>';
    ctaBtn.addEventListener('click', function () {
      openSuggestFlow(brand);
    });

    ctaBtn.setAttribute('data-open-suggest', '');
    ctaCard.appendChild(ctaStamp);
    ctaCard.appendChild(ctaTitle);
    ctaCard.appendChild(ctaDesc);
    ctaCard.appendChild(ctaBtn);
    grid.appendChild(ctaCard);
  }

  /* ==========================================================================
     Floating Theme Song Player
     ========================================================================== */

  function formatPlayerTime(seconds) {
    const safe = Number.isFinite(seconds) && seconds >= 0 ? Math.floor(seconds) : 0;
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return mins + ':' + String(secs).padStart(2, '0');
  }

  function setupThemePlayer(config) {
    const player = document.getElementById('theme-player');
    const audio = document.getElementById('theme-audio');
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const toggleIcon = document.getElementById('theme-toggle-icon');
    const labelEl = document.getElementById('theme-label');
    const timeEl = document.getElementById('theme-time');
    const trackEl = document.getElementById('theme-progress-track');
    const fillEl = document.getElementById('theme-progress-fill');
    const collapseBtn = document.getElementById('theme-collapse-btn');

    if (!player || !audio || !toggleBtn || !toggleIcon) return;

    const idleTitle = (config && config.title) || 'شغّل تتر كورة في الأوت';
    const compactTitle = 'تتر البرنامج';
    const playingTitle = (config && config.playingTitle) || 'جاري تشغيل تتر البرنامج';
    let totalDuration = (config && config.defaultDurationSeconds) || 121;
    const isMobileInit =
      window.matchMedia && window.matchMedia('(max-width: 719px)').matches;

    if (config && config.src && audio.getAttribute('src') !== config.src) {
      audio.src = config.src;
    }

    function setCollapsedUI(collapsed) {
      player.classList.toggle('is-collapsed', collapsed);
      if (collapseBtn) {
        collapseBtn.textContent = collapsed ? '▴' : '—';
        collapseBtn.setAttribute(
          'aria-label',
          collapsed ? 'تكبير مشغل التتر' : 'تصغير مشغل التتر'
        );
      }
      if (labelEl) {
        if (collapsed) {
          labelEl.textContent = audio.paused ? compactTitle : 'جاري التشغيل';
        } else {
          labelEl.textContent = audio.paused ? idleTitle : playingTitle;
        }
      }
    }

    function syncDurationFromMetadata() {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        totalDuration = audio.duration;
      }
      updateTimeAndBar();
    }

    function updateTimeAndBar() {
      const current = audio.currentTime || 0;
      const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : totalDuration;
      const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

      if (fillEl) fillEl.style.width = pct.toFixed(1) + '%';
      if (trackEl) trackEl.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (timeEl) timeEl.textContent = formatPlayerTime(current) + ' / ' + formatPlayerTime(duration);
    }

    function setPlayingUI(isPlaying) {
      player.classList.toggle('is-playing', isPlaying);
      toggleBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isPlaying ? 'إيقاف تتر كورة في الأوت' : 'تشغيل تتر كورة في الأوت');
      setIcon(toggleIcon, isPlaying ? 'pause' : 'play');
      if (labelEl) {
        if (player.classList.contains('is-collapsed')) {
          labelEl.textContent = isPlaying ? 'جاري التشغيل' : compactTitle;
        } else {
          labelEl.textContent = isPlaying ? playingTitle : idleTitle;
        }
      }
    }

    setPlayingUI(false);
    setCollapsedUI(Boolean(isMobileInit));
    if (audio.readyState >= 1) {
      syncDurationFromMetadata();
    } else {
      updateTimeAndBar();
    }

    if (collapseBtn) {
      collapseBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        setCollapsedUI(!player.classList.contains('is-collapsed'));
      });
    }

    player.addEventListener('click', function (event) {
      if (!player.classList.contains('is-collapsed')) return;
      if (event.target === toggleBtn || toggleBtn.contains(event.target)) return;
      setCollapsedUI(false);
    });

    toggleBtn.addEventListener('click', function () {
      if (audio.paused) {
        if (player.classList.contains('is-collapsed')) {
          setCollapsedUI(false);
        }
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(function () {
              setPlayingUI(true);
            })
            .catch(function () {
              setPlayingUI(false);
            });
        } else {
          setPlayingUI(true);
        }
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    audio.addEventListener('loadedmetadata', syncDurationFromMetadata);
    audio.addEventListener('durationchange', syncDurationFromMetadata);

    audio.addEventListener('timeupdate', updateTimeAndBar);

    audio.addEventListener('pause', function () {
      setPlayingUI(false);
    });

    audio.addEventListener('ended', function () {
      audio.currentTime = 0;
      setPlayingUI(false);
      updateTimeAndBar();
    });

    if (trackEl) {
      trackEl.addEventListener('click', function (event) {
        const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : totalDuration;
        if (!duration) return;
        const rect = trackEl.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        audio.currentTime = ratio * duration;
        updateTimeAndBar();
      });
    }
  }

  /* ==========================================================================
     Interactive Story Opinion Card Generator (1080x1920 Canvas PNG)
     ========================================================================== */

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapArabicText(ctx, text, maxWidth) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [''];
    const words = clean.split(' ');
    const lines = [];
    let currentLine = '';

    words.forEach(function (word) {
      const candidate = currentLine ? currentLine + ' ' + word : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          // Break single oversized token safely
          let part = '';
          for (let i = 0; i < word.length; i += 1) {
            const next = part + word[i];
            if (ctx.measureText(next).width > maxWidth && part) {
              lines.push(part);
              part = word[i];
            } else {
              part = next;
            }
          }
          currentLine = part;
        }
      }
    });

    if (currentLine) lines.push(currentLine);
    return lines;
  }

  function drawComicPanel(ctx, x, y, w, h, radius, fillStyle, shadowColor, shadowOffset) {
    const offset = shadowOffset || 10;
    ctx.save();
    drawRoundedRect(ctx, x + offset, y + offset, w, h, radius);
    ctx.fillStyle = shadowColor || '#000000';
    ctx.fill();

    drawRoundedRect(ctx, x, y, w, h, radius);
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#000000';
    ctx.stroke();
    ctx.restore();
  }

  function setupOpinionGenerator(featuredEpisode, brand) {
    const section = document.getElementById('opinion-section');
    const debate = featuredEpisode && featuredEpisode.debate;
    const canvas = document.getElementById('opinion-canvas');
    if (!section || !debate || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const kickerEl = document.getElementById('opinion-kicker');
    const titleEl = document.getElementById('opinion-section-title');
    const questionEl = document.getElementById('opinion-question');
    const choicesWrap = document.getElementById('opinion-choices');
    const nameInput = document.getElementById('opinion-name-input');
    const downloadBtn = document.getElementById('download-opinion-btn');
    const shareBtn = document.getElementById('share-opinion-btn');
    const shareLabel = document.getElementById('share-opinion-label');
    const feedbackEl = document.getElementById('opinion-feedback');

    if (kickerEl && debate.sectionKicker) kickerEl.textContent = debate.sectionKicker;
    if (titleEl && debate.sectionTitle) titleEl.textContent = debate.sectionTitle;
    if (questionEl && debate.question) questionEl.textContent = debate.question;

    let selectedChoice = (debate.choices && debate.choices[0]) || {
      id: '1',
      accent: 'gold',
      label: '1 | أسطورة اتظلمت بقلة الماتشات'
    };

    const assetsState = {
      logo: null,
      cover: null
    };

    function loadCanvasImage(src, key) {
      if (!src) return;
      const img = new Image();
      img.onload = function () {
        assetsState[key] = img;
        scheduleDraw();
      };
      img.src = src;
    }

    loadCanvasImage((brand && brand.logo) || 'assets/logo.png', 'logo');
    loadCanvasImage((featuredEpisode && featuredEpisode.cover) || 'assets/ep3_cover.jpg', 'cover');

    function showOpinionFeedback(msg, isError) {
      if (!feedbackEl) return;
      feedbackEl.textContent = msg;
      feedbackEl.classList.toggle('is-error', Boolean(isError));
      feedbackEl.hidden = false;
    }

    function renderChoiceButtons() {
      if (!choicesWrap || !Array.isArray(debate.choices)) return;
      choicesWrap.innerHTML = '';

      debate.choices.forEach(function (choice) {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = choice.id === selectedChoice.id;
        btn.className = 'opinion-choice-btn' + (isActive ? ' is-active' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
        btn.setAttribute('data-accent', choice.accent || 'gold');
        btn.setAttribute('data-choice-id', choice.id);
        btn.innerHTML = '<span class="opinion-choice-dot" aria-hidden="true"></span>';

        const text = document.createElement('span');
        text.textContent = choice.label;
        btn.appendChild(text);

        btn.addEventListener('click', function () {
          selectedChoice = choice;
          renderChoiceButtons();
          scheduleDraw();
        });

        choicesWrap.appendChild(btn);
      });
    }

    async function ensureFontsReady() {
      if (!document.fonts) return;
      try {
        await Promise.all([
          document.fonts.ready,
          document.fonts.load('700 32px Cairo'),
          document.fonts.load('800 38px Cairo'),
          document.fonts.load('900 50px Cairo')
        ]);
      } catch (e) {
        // Proceed with loaded fonts if font loader throws
      }
    }

    async function drawOpinionCard() {
      await ensureFontsReady();

      const W = 1080;
      const H = 1920;
      const isCrimson = selectedChoice.accent === 'crimson';
      const accentColor = isCrimson ? '#d91e36' : '#ffbe0b';
      const accentText = isCrimson ? '#ffffff' : '#000000';
      const secondaryAccent = isCrimson ? '#ffbe0b' : '#d91e36';

      ctx.clearRect(0, 0, W, H);

      // 1. Stormy Stadium Night Background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#0b0914');
      bgGrad.addColorStop(0.48, '#1a112c');
      bgGrad.addColorStop(1, '#0b0914');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Floodlight & accent radial glows
      const topGlow = ctx.createRadialGradient(W / 2, 260, 40, W / 2, 260, 640);
      topGlow.addColorStop(0, 'rgba(245, 166, 35, 0.28)');
      topGlow.addColorStop(0.55, 'rgba(217, 30, 54, 0.14)');
      topGlow.addColorStop(1, 'rgba(11, 9, 20, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, W, 1050);

      // Subtle comic rays from top center
      ctx.save();
      ctx.translate(W / 2, 290);
      for (let i = 0; i < 16; i += 1) {
        const angle = (i * Math.PI * 2) / 16;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * 1450, Math.sin(angle) * 1450);
        ctx.lineTo(Math.cos(angle + 0.11) * 1450, Math.sin(angle + 0.11) * 1450);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 190, 11, 0.045)' : 'rgba(217, 30, 54, 0.04)';
        ctx.fill();
      }
      ctx.restore();

      // Halftone dot pattern
      ctx.save();
      ctx.fillStyle = 'rgba(247, 239, 226, 0.07)';
      for (let py = 200; py < 1680; py += 28) {
        const offset = (py / 28) % 2 === 0 ? 0 : 14;
        for (let px = 60 + offset; px < W - 50; px += 28) {
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Safe-zone subtle comic frame (Y: 200..1655, X: 65..1015)
      ctx.save();
      drawRoundedRect(ctx, 65, 200, 950, 1455, 28);
      ctx.strokeStyle = 'rgba(255, 190, 11, 0.3)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();

      // 2. Top Logo (Y: 215..355)
      if (assetsState.logo) {
        const logoH = 140;
        const logoW = (assetsState.logo.naturalWidth / assetsState.logo.naturalHeight) * logoH;
        ctx.save();
        ctx.shadowColor = 'rgba(245, 166, 35, 0.52)';
        ctx.shadowBlur = 22;
        ctx.drawImage(assetsState.logo, (W - logoW) / 2, 216, logoW, logoH);
        ctx.restore();
      }

      // 3. Tilted Comic Stamp ("محكمة الأوت") (Y: 368..424)
      ctx.save();
      ctx.translate(W / 2, 396);
      ctx.rotate((-2.2 * Math.PI) / 180);
      drawComicPanel(ctx, -155, -28, 310, 56, 10, '#d91e36', '#000000', 6);
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 32px "Cairo", Tahoma, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(debate.sectionKicker || 'محكمة الأوت', 0, 2);
      ctx.restore();

      // 4. Debate Question (Y: 438..546)
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = '900 46px "Cairo", Tahoma, sans-serif';
      const qLines = wrapArabicText(ctx, debate.question, 900);
      let qY = qLines.length > 1 ? 436 : 458;
      qLines.slice(0, 2).forEach(function (line) {
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#000000';
        ctx.strokeText(line, W / 2, qY);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(line, W / 2, qY);
        qY += 56;
      });
      ctx.restore();

      // 5. Centered Episode Cover Poster (Y: 562..952, 9:16 220x390)
      ctx.save();
      ctx.translate(W / 2, 757);
      ctx.rotate((-1.5 * Math.PI) / 180);
      drawComicPanel(ctx, -112, -197, 224, 394, 18, '#23173a', accentColor, 10);
      if (assetsState.cover) {
        drawRoundedRect(ctx, -106, -191, 212, 382, 14);
        ctx.clip();
        ctx.drawImage(assetsState.cover, -106, -191, 212, 382);
      }
      ctx.restore();

      // 6. Full-Width High-Contrast Verdict Box BELOW Poster (X: 80..1000, Y: 985..1245)
      const verdictBg = isCrimson ? '#d91e36' : '#ffbe0b';
      const verdictShadow = isCrimson ? '#ffbe0b' : '#d91e36';
      const verdictTextColor = isCrimson ? '#ffffff' : '#0b0914';

      drawComicPanel(ctx, 80, 985, 920, 260, 22, verdictBg, verdictShadow, 12);

      // Verdict Top Badge overlapping top border cleanly
      ctx.save();
      ctx.translate(W / 2, 985);
      ctx.rotate((-1.5 * Math.PI) / 180);
      drawComicPanel(ctx, -165, -26, 330, 52, 10, '#171024', '#000000', 5);
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 30px "Cairo", Tahoma, sans-serif';
      ctx.fillStyle = '#ffbe0b';
      ctx.fillText('اختياري في الحلقة', 0, 2);
      ctx.restore();

      // Giant Stance Label inside Full-Width Verdict Box
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      let choiceFontSize = 58;
      ctx.font = '900 ' + choiceFontSize + 'px "Cairo", Tahoma, sans-serif';
      let choiceLines = wrapArabicText(ctx, selectedChoice.label, 850);
      if (choiceLines.length > 2) {
        choiceFontSize = 48;
        ctx.font = '900 ' + choiceFontSize + 'px "Cairo", Tahoma, sans-serif';
        choiceLines = wrapArabicText(ctx, selectedChoice.label, 850);
      }
      const lineStep = Math.round(choiceFontSize * 1.32);
      const blockHeight = choiceLines.slice(0, 3).length * lineStep;
      let textY = 1130 - blockHeight / 2;
      if (textY < 1028) textY = 1028;

      choiceLines.slice(0, 3).forEach(function (line) {
        if (isCrimson) {
          ctx.lineWidth = 8;
          ctx.strokeStyle = '#000000';
          ctx.strokeText(line, W / 2, textY);
        }
        ctx.fillStyle = verdictTextColor;
        ctx.fillText(line, W / 2, textY);
        textY += lineStep;
      });
      ctx.restore();

      // 7. Enlarged Visitor Name Strip (X: 80..1000, Y: 1274..1414)
      drawComicPanel(ctx, 80, 1274, 920, 140, 18, '#f7efe2', '#000000', 10);

      const rawName = nameInput ? nameInput.value.trim() : '';
      const displayName = rawName || debate.defaultName || 'مشاهد من كورة في الأوت';
      const namePrefix = 'رأي: ' + displayName;

      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let nameFontSize = 50;
      ctx.font = '900 ' + nameFontSize + 'px "Cairo", Tahoma, sans-serif';
      while (ctx.measureText(namePrefix).width > 840 && nameFontSize > 30) {
        nameFontSize -= 2;
        ctx.font = '900 ' + nameFontSize + 'px "Cairo", Tahoma, sans-serif';
      }
      const nameLines = wrapArabicText(ctx, namePrefix, 840);
      if (nameLines.length === 1) {
        ctx.fillStyle = '#0b0914';
        ctx.fillText(nameLines[0], W / 2, 1346);
      } else {
        ctx.fillStyle = '#0b0914';
        ctx.fillText(nameLines[0], W / 2, 1318);
        ctx.fillText(nameLines[1], W / 2, 1374);
      }
      ctx.restore();

      // 8. Enlarged Bottom Callout Footer (Y: 1442..1636)
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = '800 34px "Cairo", Tahoma, sans-serif';
      ctx.fillStyle = '#f7efe2';
      ctx.fillText('شارك برأيك واعمل منشن لـ', W / 2, 1442);

      ctx.direction = 'ltr';
      ctx.font = '900 52px "Cairo", Tahoma, sans-serif';
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#000000';
      const handleText = debate.handleWatermark || '@korafielout';
      ctx.strokeText(handleText, W / 2, 1492);
      ctx.fillStyle = '#ffbe0b';
      ctx.fillText(handleText, W / 2, 1492);

      drawComicPanel(ctx, 290, 1568, 500, 62, 999, '#171024', '#000000', 5);
      ctx.font = '800 32px "Cairo", Tahoma, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textBaseline = 'middle';
      ctx.fillText(debate.siteUrl || 'korafielout.github.io', W / 2, 1600);
      ctx.restore();
    }

    let drawScheduled = false;
    function scheduleDraw() {
      if (drawScheduled) return;
      drawScheduled = true;
      requestAnimationFrame(function () {
        drawScheduled = false;
        drawOpinionCard();
      });
    }

    function canvasToPngBlob() {
      return new Promise(function (resolve, reject) {
        try {
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error('Failed to generate PNG blob'));
          }, 'image/png');
        } catch (err) {
          reject(err);
        }
      });
    }

    const canNativeShareFile = function () {
      try {
        if (!navigator.share || !navigator.canShare || typeof File === 'undefined') return false;
        const testFile = new File([new Uint8Array([0])], 'test.png', { type: 'image/png' });
        return navigator.canShare({ files: [testFile] });
      } catch (e) {
        return false;
      }
    };

    const supportsFileShare = canNativeShareFile();
    if (shareBtn && shareLabel) {
      shareLabel.textContent = supportsFileShare ? 'مشاركة مباشرة' : 'نسخ رابط الموقع';
      setIcon(document.getElementById('opinion-share-icon'), supportsFileShare ? 'share' : 'copy');
    }

    if (nameInput) {
      nameInput.addEventListener('input', scheduleDraw);
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', async function () {
        try {
          await drawOpinionCard();
          const blob = await canvasToPngBlob();
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = debate.downloadFilename || 'korafielout-opinion.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () {
            URL.revokeObjectURL(url);
          }, 2000);
          showOpinionFeedback('تم تجهيز وتحميل كارت الستوري (1080x1920) بنجاح.', false);
        } catch (err) {
          if (window.location.protocol === 'file:') {
            showOpinionFeedback(
              'المتصفح يمنع تصدير الصورة عند الفتح المباشر عبر file://. شغّل الموقع عبر رابط GitHub Pages أو خادم محلي.',
              true
            );
          } else {
            showOpinionFeedback('تعذر تصدير الصورة حالياً. جرّب التحديث أو استخدام متصفح آخر.', true);
          }
        }
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', async function () {
        if (supportsFileShare) {
          try {
            await drawOpinionCard();
            const blob = await canvasToPngBlob();
            const file = new File([blob], debate.downloadFilename || 'korafielout-opinion.png', {
              type: 'image/png'
            });
            await navigator.share({
              title: (brand && brand.name) || 'كورة في الأوت',
              text: debate.question,
              files: [file]
            });
            showOpinionFeedback('تم فتح قائمة المشاركة بنجاح.', false);
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }

        const siteUrl = 'https://' + (debate.siteUrl || 'korafielout.pages.dev');
        copyText(siteUrl)
          .then(function () {
            if (shareLabel) shareLabel.textContent = 'تم نسخ الرابط';
            showOpinionFeedback('تم نسخ رابط الموقع لمشاركته مع أصحابك.', false);
            setTimeout(function () {
              if (shareLabel) shareLabel.textContent = 'نسخ رابط الموقع';
            }, 2200);
          })
          .catch(function () {
            showOpinionFeedback('تعذر نسخ الرابط تلقائياً: ' + siteUrl, true);
          });
      });
    }

    renderChoiceButtons();
    drawOpinionCard();

    return function refreshOpinionConfig() {
      if (kickerEl && debate.sectionKicker) kickerEl.textContent = debate.sectionKicker;
      if (titleEl && debate.sectionTitle) titleEl.textContent = debate.sectionTitle;
      if (questionEl && debate.question) questionEl.textContent = debate.question;
      if (Array.isArray(debate.choices) && debate.choices.length > 0) {
        const match = debate.choices.find(function (c) {
          return c.id === selectedChoice.id;
        });
        selectedChoice = match || debate.choices[0];
      }
      renderChoiceButtons();
      drawOpinionCard();
    };
  }

  /* ==========================================================================
     Modals Management (Sources + Suggest Episode)
     ========================================================================== */

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    const focusTarget = modal.querySelector('input, textarea, button');
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function openSourcesModal(episodeTitle, sources) {
    const titleEl = document.getElementById('sources-modal-title');
    const listEl = document.getElementById('sources-list');
    if (!titleEl || !listEl) return;

    titleEl.textContent = episodeTitle || 'مصادر الحلقة';
    listEl.innerHTML = '';

    const items = Array.isArray(sources) && sources.length > 0
      ? sources
      : ['سيتم إضافة روابط المصادر التفصيلية قريباً'];

    const urlRe = /(https?:\/\/[^\s)]+)/g;

    items.forEach(function (rawSrc) {
      const src = String(rawSrc || '');
      const li = document.createElement('li');
      const matches = src.match(urlRe);

      if (!matches || matches.length === 0) {
        li.textContent = src;
        listEl.appendChild(li);
        return;
      }

      const firstUrl = matches[0];
      const labelPart = src
        .replace(firstUrl, '')
        .replace(/[:\-–—]\s*$/, '')
        .trim();

      if (labelPart) {
        const textSpan = document.createElement('span');
        textSpan.className = 'source-text';
        textSpan.textContent = labelPart + ' ';
        li.appendChild(textSpan);
      }

      const link = document.createElement('a');
      link.className = 'source-link';
      link.href = firstUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'فتح المصدر ↗';
      try {
        const host = new URL(firstUrl).hostname.replace(/^www\./, '');
        link.title = host;
      } catch (_) {}
      li.appendChild(link);
      listEl.appendChild(li);
    });

    openModal('sources-modal');
  }

  function setupModals(brand) {
    document.querySelectorAll('.modal-close-btn').forEach(function (btn) {
      btn.innerHTML = ICONS.close;
    });

    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const modal = document.getElementById(btn.getAttribute('data-close-modal'));
        closeModal(modal);
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop) {
          closeModal(backdrop);
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
      }
    });

    const watchSourcesBtn = document.getElementById('watch-modal-sources-btn');
    if (watchSourcesBtn) {
      watchSourcesBtn.addEventListener('click', function () {
        const ep = currentWatchEpisode;
        const watchModal = document.getElementById('watch-modal');
        if (watchModal) closeModal(watchModal);
        if (ep) {
          openSourcesModal(ep.title, ep.sources || []);
        }
      });
    }

    document.querySelectorAll('[data-open-suggest]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openSuggestFlow(brand);
      });
    });

    const openSuggestBtn = document.getElementById('open-suggest-btn');
    if (openSuggestBtn && !openSuggestBtn.hasAttribute('data-open-suggest')) {
      openSuggestBtn.addEventListener('click', function () {
        openSuggestFlow(brand);
      });
    }

    const suggestForm = document.getElementById('suggest-form');
    const copySuggestionBtn = document.getElementById('copy-suggestion-btn');
    const copySuggestionLabel = document.getElementById('copy-suggestion-label');
    const feedbackEl = document.getElementById('suggest-feedback');

    function getFormValues() {
      const topic = (document.getElementById('suggest-topic').value || '').trim();
      const angle = (document.getElementById('suggest-angle').value || '').trim();
      const sender = (document.getElementById('suggest-sender').value || '').trim();
      return { topic: topic, angle: angle, sender: sender };
    }

    function showFeedback(message, isError) {
      if (!feedbackEl) return;
      feedbackEl.textContent = message;
      feedbackEl.classList.toggle('is-error', Boolean(isError));
      feedbackEl.hidden = false;
    }

    function buildFormattedSuggestion(vals) {
      return [
        'اقتراح حلقة جديدة لبرنامج كورة في الأوت:',
        '- اللاعب / الموضوع: ' + vals.topic,
        '- السؤال أو الزاوية: ' + vals.angle,
        '- الاسم / الحساب: ' + (vals.sender || 'غير مذكور')
      ].join('\n');
    }

    function buildGmailComposeUrl(email, subject, body) {
      const params = new URLSearchParams({
        view: 'cm',
        fs: '1',
        to: email,
        su: subject,
        body: body
      });
      return 'https://mail.google.com/mail/?' + params.toString();
    }

    if (suggestForm) {
      const submitBtn = document.getElementById('suggest-submit-btn');
      suggestForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        const vals = getFormValues();
        if (!vals.topic || !vals.angle) {
          showFeedback('من فضلك اكتب اسم اللاعب أو الموضوع والسؤال اللي عايز نحقق فيه.', true);
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        showFeedback('جاري إرسال اقتراحك لفريق الإعداد...', false);

        try {
          const res = await fetch('/api/suggest', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(vals)
          });
          if (res.ok) {
            const payload = await res.json().catch(function () {
              return {};
            });
            if (payload && payload.ok) {
              suggestForm.reset();
              showFeedback('تم استلام اقتراحك وحفظه لفريق الإعداد بنجاح! شكراً يا كشّاف.', false);
              if (submitBtn) submitBtn.disabled = false;
              return;
            }
          }
        } catch (_) {
          // Fallback to Gmail compose on static hosts
        }

        if (submitBtn) submitBtn.disabled = false;
        const email = (brand && brand.email) || 'korafielout@gmail.com';
        const subject = 'اقتراح حلقة جديدة: ' + vals.topic;
        const bodyText = buildFormattedSuggestion(vals);
        const gmailUrl = buildGmailComposeUrl(email, subject, bodyText);

        showFeedback('تم فتح رسالة جاهزة في Gmail. يمكنك أيضاً استخدام زر نسخ الاقتراح.', false);
        const popup = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        if (!popup) {
          window.location.href = gmailUrl;
        }
      });
    }

    if (copySuggestionBtn) {
      copySuggestionBtn.addEventListener('click', function () {
        const vals = getFormValues();
        if (!vals.topic && !vals.angle) {
          showFeedback('اكتب فكرة الاقتراح أولاً عشان ننسخها لك.', true);
          return;
        }
        const formatted = buildFormattedSuggestion({
          topic: vals.topic || 'غير محدد',
          angle: vals.angle || 'غير محدد',
          sender: vals.sender
        });
        copyText(formatted)
          .then(function () {
            if (copySuggestionLabel) copySuggestionLabel.textContent = 'تم النسخ';
            showFeedback('تم نسخ الاقتراح للحافظة بنجاح. ابعتهولنا في أي رسالة.', false);
            setTimeout(function () {
              if (copySuggestionLabel) copySuggestionLabel.textContent = 'نسخ الاقتراح';
            }, 2200);
          })
          .catch(function () {
            showFeedback('تعذر النسخ التلقائي؛ استخدم إرسال عبر البريد أو انسخ النص يدوياً.', true);
          });
      });
    }
  }

  function setupCopyEmail(brand) {
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyEmailText = document.getElementById('copy-email-text');
    const copyIconEl = document.getElementById('footer-copy-icon');
    const email = (brand && brand.email) || 'korafielout@gmail.com';

    if (!copyEmailBtn || !copyEmailText) return;

    copyEmailBtn.addEventListener('click', function () {
      copyText(email)
        .then(function () {
          copyEmailText.removeAttribute('dir');
          copyEmailText.textContent = 'تم نسخ البريد';
          setIcon(copyIconEl, 'check');
          setTimeout(function () {
            copyEmailText.setAttribute('dir', 'ltr');
            copyEmailText.textContent = email;
            setIcon(copyIconEl, 'copy');
          }, 2200);
        })
        .catch(function () {
          copyEmailText.textContent = email;
        });
    });
  }

  /* ==========================================================================
     Upcoming Episode Trailer & Calendar Reminders
     ========================================================================== */

  function formatUtcCalendarStamp(ms) {
    const d = new Date(ms);
    const pad = function (n) {
      return String(n).padStart(2, '0');
    };
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      'T' +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      pad(d.getUTCSeconds()) +
      'Z'
    );
  }

  function escapeIcsText(value) {
    return String(value || '')
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function buildGoogleCalendarUrl(trailer, startMs, endMs, siteUrl) {
    const startStamp = formatUtcCalendarStamp(startMs);
    const endStamp = formatUtcCalendarStamp(endMs);
    const summary = 'كورة في الأوت: ' + (trailer.title || 'حلقة جديدة');
    const details = (trailer.description || '') + '\n\nمشاهدة الحلقة عبر الموقع: ' + siteUrl;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: summary,
      dates: startStamp + '/' + endStamp,
      details: details,
      location: siteUrl
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  function downloadIcsReminder(trailer, startMs, endMs, siteUrl) {
    const summary = 'كورة في الأوت: ' + (trailer.title || 'حلقة جديدة');
    const description = (trailer.description || '') + '\n\nرابط البرنامج: ' + siteUrl;
    const uid = 'korafielout-' + startMs + '@korafielout.pages.dev';
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kora Fi El Out//Show Hub//AR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:' + uid,
      'DTSTAMP:' + formatUtcCalendarStamp(Date.now()),
      'DTSTART:' + formatUtcCalendarStamp(startMs),
      'DTEND:' + formatUtcCalendarStamp(endMs),
      'SUMMARY:' + escapeIcsText(summary),
      'DESCRIPTION:' + escapeIcsText(description),
      'URL:' + siteUrl,
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + escapeIcsText('تذكير: عرض ' + summary + ' بعد 15 دقيقة'),
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    const blob = new Blob([lines.join('\r\n') + '\r\n'], {
      type: 'text/calendar;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'korafielout-reminder.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 2000);
  }

  function renderUpcomingTrailer(trailer) {
    const section = document.getElementById('upcoming-trailer-section');
    if (!section || !trailer || !trailer.enabled) return;

    const targetMs = Date.parse(trailer.releaseDate);
    if (trailer.autoHideAfterRelease && Number.isFinite(targetMs) && Date.now() >= targetMs) {
      section.hidden = true;
      return;
    }

    section.hidden = false;

    const badgeEl = document.getElementById('trailer-badge');
    const titleEl = document.getElementById('trailer-title');
    const descEl = document.getElementById('trailer-description');
    const releaseLabelEl = document.getElementById('trailer-release-label');
    const posterImgEl = document.getElementById('trailer-poster-img');
    const videoEl = document.getElementById('trailer-video');
    const ytWrap = document.getElementById('trailer-youtube-wrap');
    const ytLink = document.getElementById('trailer-youtube-link');
    const daysEl = document.getElementById('trailer-days');
    const hoursEl = document.getElementById('trailer-hours');
    const minutesEl = document.getElementById('trailer-minutes');
    const secondsEl = document.getElementById('trailer-seconds');
    const gcalBtn = document.getElementById('trailer-gcal-btn');
    const icalBtn = document.getElementById('trailer-ical-btn');
    const feedbackEl = document.getElementById('trailer-feedback');

    if (badgeEl && trailer.badge) badgeEl.textContent = trailer.badge;
    if (titleEl && trailer.title) titleEl.textContent = trailer.title;
    if (descEl && trailer.description) descEl.textContent = trailer.description;

    if (releaseLabelEl && Number.isFinite(targetMs)) {
      try {
        const formattedDate = new Intl.DateTimeFormat('ar-EG', {
          timeZone: 'Africa/Cairo',
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          hour: 'numeric',
          minute: '2-digit'
        }).format(new Date(targetMs));
        releaseLabelEl.textContent = formattedDate + ' بتوقيت القاهرة';
      } catch (e) {
        releaseLabelEl.textContent = trailer.badge || 'قريباً بتوقيت القاهرة';
      }
    }

    const hasMp4 = Boolean(typeof trailer.mp4Path === 'string' && trailer.mp4Path.trim());
    const hasYoutube = Boolean(typeof trailer.youtubeUrl === 'string' && trailer.youtubeUrl.trim());
    const hasPoster = Boolean(typeof trailer.posterImage === 'string' && trailer.posterImage.trim());

    if (hasMp4 && videoEl) {
      if (hasPoster) videoEl.poster = trailer.posterImage;
      videoEl.src = trailer.mp4Path.trim();
      videoEl.hidden = false;
      if (posterImgEl) posterImgEl.hidden = true;
      if (ytWrap) ytWrap.hidden = true;
    } else {
      if (videoEl) {
        videoEl.pause();
        videoEl.removeAttribute('src');
        videoEl.removeAttribute('poster');
        videoEl.hidden = true;
      }
      if (posterImgEl) {
        if (hasPoster) {
          posterImgEl.src = trailer.posterImage.trim();
          posterImgEl.alt = trailer.title || 'إعلان الحلقة القادمة';
          posterImgEl.hidden = false;
        } else {
          posterImgEl.hidden = true;
        }
      }
      if (ytWrap && ytLink) {
        if (hasYoutube) {
          ytLink.href = trailer.youtubeUrl.trim();
          ytWrap.hidden = false;
        } else {
          ytWrap.hidden = true;
        }
      }
    }

    if (videoEl) {
      videoEl.addEventListener('play', function () {
        const themeAudio = document.getElementById('theme-audio');
        if (themeAudio && !themeAudio.paused) {
          themeAudio.pause();
        }
      });
    }

    function updateTrailerCountdown() {
      const remainingMs = Number.isFinite(targetMs) ? targetMs - Date.now() : 0;
      if (remainingMs <= 0) {
        if (trailerInterval) {
          clearInterval(trailerInterval);
          trailerInterval = null;
        }
        if (trailer.autoHideAfterRelease) {
          section.hidden = true;
        }
        return false;
      }

      const totalSec = Math.floor(remainingMs / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      const pad = function (n) {
        return String(n).padStart(2, '0');
      };

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);
      return true;
    }

    if (updateTrailerCountdown()) {
      trailerInterval = setInterval(updateTrailerCountdown, 1000);
    }

    if (Number.isFinite(targetMs)) {
      const durationMs = (Number(trailer.durationMinutes) || 15) * 60000;
      const endMs = targetMs + durationMs;
      const siteUrl = 'https://korafielout.pages.dev/';

      if (gcalBtn) {
        gcalBtn.href = buildGoogleCalendarUrl(trailer, targetMs, endMs, siteUrl);
      }

      if (icalBtn) {
        icalBtn.addEventListener('click', function () {
          downloadIcsReminder(trailer, targetMs, endMs, siteUrl);
          if (feedbackEl) {
            feedbackEl.textContent = 'تم تحميل ملف التذكير (korafielout-reminder.ics). افتحه لإضافة الموعد لتقويم جهازك.';
            feedbackEl.classList.remove('is-error');
            feedbackEl.hidden = false;
          }
        });
      }
    }
  }

  function initStaticIcons() {
    setIcon(document.getElementById('trailer-gcal-icon'), 'calendar');
    setIcon(document.getElementById('trailer-ical-icon'), 'bell');
    setIcon(document.getElementById('trailer-yt-icon'), 'youtube');
    setIcon(document.getElementById('countdown-icon'), 'clock');
    setIcon(document.getElementById('featured-play-icon'), 'play');
    setIcon(document.getElementById('featured-sources-icon'), 'archive');
    setIcon(document.getElementById('watch-modal-sources-icon'), 'archive');
    setIcon(document.getElementById('opinion-download-icon'), 'download');
    setIcon(document.getElementById('opinion-share-icon'), 'copy');
    setIcon(document.getElementById('footer-mail-icon'), 'mail');
    setIcon(document.getElementById('footer-copy-icon'), 'copy');
    setIcon(document.getElementById('suggest-mail-icon'), 'mail');
    setIcon(document.getElementById('suggest-copy-icon'), 'copy');
  }

  /* ==========================================================================
     Cross-Platform Episode View Counter (/api/views + static fallback)
     ========================================================================== */

  const VIEW_PLATFORM_LABELS = [
    ['youtube', 'يوتيوب'],
    ['tiktok', 'تيك توك'],
    ['instagram', 'إنستجرام'],
    ['facebook', 'فيسبوك'],
    ['x', 'X']
  ];

  function extractYouTubeId(url) {
    if (!url || typeof url !== 'string') return '';
    const match =
      url.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{6,20})/) ||
      url.match(/youtu\.be\/([A-Za-z0-9_-]{6,20})/) ||
      url.match(/[?&]v=([A-Za-z0-9_-]{6,20})/);
    return match ? match[1] : '';
  }

  function normalizeViewsEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const entry = {
      youtube: Math.max(0, Math.floor(Number(raw.youtube) || 0)),
      tiktok: Math.max(0, Math.floor(Number(raw.tiktok) || 0)),
      instagram: Math.max(0, Math.floor(Number(raw.instagram) || 0)),
      facebook: Math.max(0, Math.floor(Number(raw.facebook) || 0)),
      x: Math.max(0, Math.floor(Number(raw.x) || 0))
    };
    const sum = entry.youtube + entry.tiktok + entry.instagram + entry.facebook + entry.x;
    const explicitTotal = Math.max(0, Math.floor(Number(raw.total) || 0));
    entry.total = Math.max(sum, explicitTotal);
    return entry.total > 0 ? entry : null;
  }

  function buildViewsBreakdown(entry) {
    const parts = [];
    VIEW_PLATFORM_LABELS.forEach(function (pair) {
      const val = entry[pair[0]];
      if (val > 0) {
        parts.push(pair[1] + ': ' + val.toLocaleString('en-US'));
      }
    });
    return parts.length ? 'تفاصيل المشاهدات — ' + parts.join(' | ') : '';
  }

  function animateCounterValue(numEl, targetValue) {
    const prevValue = Number(numEl.dataset.currentCount || 0);
    numEl.dataset.currentCount = String(targetValue);

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || prevValue === targetValue) {
      numEl.textContent = targetValue.toLocaleString('en-US');
      return;
    }

    const startTime = performance.now();
    const duration = 650;

    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(prevValue + (targetValue - prevValue) * eased);
      numEl.textContent = current.toLocaleString('en-US');
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  function updateViewsPillElement(pillEl, entry) {
    if (!pillEl || !entry || entry.total <= 0) return;

    let numEl = pillEl.querySelector('.views-counter-num');
    if (!numEl) {
      pillEl.classList.remove('is-new-pill');
      pillEl.innerHTML =
        '<span class="views-live-dot" aria-hidden="true"></span>' +
        '<span class="views-counter-num">0</span>' +
        '<span class="views-counter-label">مشاهدة</span>';
      numEl = pillEl.querySelector('.views-counter-num');
    }

    const breakdown = buildViewsBreakdown(entry);
    if (breakdown) {
      pillEl.title = breakdown;
      pillEl.setAttribute('aria-label', 'إجمالي المشاهدات ' + entry.total.toLocaleString('en-US') + '. ' + breakdown);
    }

    pillEl.hidden = false;
    animateCounterValue(numEl, entry.total);
  }

  function applyEpisodeViewsMap(viewsMap, featuredEpisode) {
    if (!viewsMap || typeof viewsMap !== 'object') return;

    document.querySelectorAll('[data-spotlight-views]').forEach(function (pill) {
      const epId = pill.getAttribute('data-spotlight-views');
      if (!epId) return;
      const entry = viewsMap[epId];
      if (entry && entry.total > 0) {
        updateViewsPillElement(pill, entry);
      } else {
        pill.classList.add('is-new-pill');
        pill.textContent = '🆕 نازلة حالا';
        pill.hidden = false;
      }
    });

    Object.keys(viewsMap).forEach(function (epId) {
      const featuredPill = document.querySelector('[data-featured-views="' + epId + '"]');
      if (featuredPill) {
        updateViewsPillElement(featuredPill, viewsMap[epId]);
      }
      const archivePill = document.querySelector('[data-episode-views="' + epId + '"]');
      if (archivePill) {
        updateViewsPillElement(archivePill, viewsMap[epId]);
      }
    });
  }

  function setupLiveViewsCounter(data) {
    const localViews = {};
    const ytPairs = [];
    const seenIds = {};

    function collectEpisode(ep) {
      if (!ep || !ep.id || seenIds[ep.id]) return;
      seenIds[ep.id] = true;

      const normalized = normalizeViewsEntry(ep.views);
      if (normalized) {
        localViews[ep.id] = normalized;
      }

      const ytId = ep.links ? extractYouTubeId(ep.links.youtube) : '';
      if (ytId) {
        ytPairs.push(ep.id + ':' + ytId);
      }
    }

    collectEpisode(data.featuredEpisode);
    if (Array.isArray(data.episodes)) {
      data.episodes.forEach(collectEpisode);
    }

    latestViewsMap = Object.assign({}, localViews);
    applyEpisodeViewsMap(latestViewsMap, data.featuredEpisode);
    renderProgramStats(data, latestViewsMap);
    renderSportsTicker(data, latestViewsMap);

    if (!window.fetch) return;

    const query = ytPairs.length ? '?yt=' + encodeURIComponent(ytPairs.join(',')) : '';
    fetch('/api/views' + query, { headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) return null;
        const contentType = res.headers.get('content-type') || '';
        if (contentType.indexOf('application/json') === -1) return null;
        return res.json();
      })
      .then(function (payload) {
        if (!payload || !payload.episodes || typeof payload.episodes !== 'object') return;
        const merged = Object.assign({}, localViews);
        let didIncrease = false;

        Object.keys(payload.episodes).forEach(function (epId) {
          const remoteEntry = normalizeViewsEntry(payload.episodes[epId]);
          const localEntry = localViews[epId];
          if (remoteEntry && localEntry) {
            const combined = {
              youtube: Math.max(remoteEntry.youtube, localEntry.youtube),
              tiktok: Math.max(remoteEntry.tiktok, localEntry.tiktok),
              instagram: Math.max(remoteEntry.instagram, localEntry.instagram),
              facebook: Math.max(remoteEntry.facebook, localEntry.facebook),
              x: Math.max(remoteEntry.x, localEntry.x)
            };
            combined.total =
              combined.youtube + combined.tiktok + combined.instagram + combined.facebook + combined.x;
            if (combined.total > localEntry.total) didIncrease = true;
            if (combined.total > 0) merged[epId] = combined;
          } else if (remoteEntry) {
            didIncrease = true;
            merged[epId] = remoteEntry;
          }
        });

        if (Object.keys(merged).length > 0) {
          latestViewsMap = merged;
          if (didIncrease && Array.isArray(data.episodes)) {
            data.episodes.forEach(function (ep) {
              if (ep && ep.id && merged[ep.id]) {
                ep.views = {
                  youtube: merged[ep.id].youtube,
                  tiktok: merged[ep.id].tiktok,
                  instagram: merged[ep.id].instagram,
                  facebook: merged[ep.id].facebook,
                  x: merged[ep.id].x
                };
              }
            });
            renderEpisodes(data.episodes, data.featuredEpisode);
          } else {
            applyEpisodeViewsMap(merged, data.featuredEpisode);
          }
          renderProgramStats(data, merged);
          renderSportsTicker(data, merged);
        }
      })
      .catch(function () {
        // Silent fallback on static hosts without /api/views
      });
  }

  /* ==========================================================================
     Program Stats Bar & Live Audience Polls (Debate + Next Episode)
     ========================================================================== */

  function renderProgramStats(data, viewsMap) {
    const totalViewsEl = document.getElementById('stat-total-views');
    const totalEpisodesEl = document.getElementById('stat-total-episodes');
    const totalScoutsEl = document.getElementById('stat-total-scouts');

    if (totalEpisodesEl && Array.isArray(data.episodes)) {
      animateStatNumber(totalEpisodesEl, data.episodes.length, '');
    }
    if (totalScoutsEl && Array.isArray(data.hallOfFame)) {
      animateStatNumber(totalScoutsEl, data.hallOfFame.length, '');
    }
    if (totalViewsEl && viewsMap && typeof viewsMap === 'object') {
      let sum = 0;
      Object.keys(viewsMap).forEach(function (epId) {
        if (viewsMap[epId] && viewsMap[epId].total > 0) {
          sum += viewsMap[epId].total;
        }
      });
      if (sum > 0) {
        animateStatNumber(totalViewsEl, sum, '+');
        const tileEl = document.getElementById('stat-views-tile');
        const chipEl = document.getElementById('stat-milestone-chip');
        if (sum >= 1000000) {
          if (tileEl) tileEl.classList.add('is-million');
          if (chipEl) chipEl.hidden = false;
        }
      }
    }
  }

  function animateStatNumber(el, targetValue, suffix) {
    if (!el) return;
    const prevValue = Number(el.dataset.currentCount || 0);
    el.dataset.currentCount = String(targetValue);
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || prevValue === targetValue) {
      el.textContent = targetValue.toLocaleString('en-US') + (suffix || '');
      return;
    }
    const startTime = performance.now();
    const duration = 720;
    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(prevValue + (targetValue - prevValue) * eased);
      el.textContent = current.toLocaleString('en-US') + (suffix || '');
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  function setupScrollReveal() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll(
      '.stat-tile, .platform-card, .hof-card'
    );
    if (!targets.length || prefersReduced || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        el.classList.add('is-visible');
        return;
      }
      el.classList.add('reveal-item');
      observer.observe(el);
    });
  }

  function getSavedVote(pollId) {
    try {
      return localStorage.getItem('korafielout_vote_' + pollId) || '';
    } catch (_) {
      return '';
    }
  }

  function setSavedVote(pollId, optionId) {
    try {
      localStorage.setItem('korafielout_vote_' + pollId, optionId);
    } catch (_) {}
  }

  function setupLivePolls(data) {
    const featured = data.featuredEpisode;
    const debate = featured && featured.debate;
    const debatePollId =
      featured && debate ? debate.pollId || 'debate-' + featured.id : '';
    const nextVote = data.nextEpisodeVote;
    const nextPollId = nextVote && nextVote.enabled && nextVote.pollId ? nextVote.pollId : '';

    const pollIds = [];
    if (debatePollId) pollIds.push(debatePollId);
    if (nextPollId) pollIds.push(nextPollId);
    if (pollIds.length === 0) return;

    const debateBox = document.getElementById('debate-live-poll');
    const debateVoteBtn = document.getElementById('debate-vote-btn');
    const debateTotalEl = document.getElementById('debate-total-votes');
    const debateBarsEl = document.getElementById('debate-poll-bars');
    const debateFeedbackEl = document.getElementById('debate-vote-feedback');

    const nextSection = document.getElementById('next-episode-vote-section');
    const nextKickerEl = document.getElementById('next-vote-kicker');
    const nextTitleEl = document.getElementById('next-vote-title');
    const nextSubtitleEl = document.getElementById('next-vote-subtitle');
    const nextBadgeEl = document.getElementById('next-vote-schedule-badge');
    const nextTotalEl = document.getElementById('next-vote-total');
    const nextOptionsEl = document.getElementById('next-vote-options');
    const nextFeedbackEl = document.getElementById('next-vote-feedback');

    const pollState = {};

    function renderDebatePoll() {
      if (!debateBox || !debate || !Array.isArray(debate.choices)) return;
      const state = pollState[debatePollId] || { counts: {}, total: 0 };
      const total = state.total || 0;
      const votedOption = getSavedVote(debatePollId);

      if (debateTotalEl) {
        debateTotalEl.textContent =
          total > 0 ? total.toLocaleString('en-US') + ' صوت حتى الآن' : 'كن أول من يشارك برأيه';
      }

      if (debateVoteBtn) {
        if (votedOption) {
          debateVoteBtn.textContent = 'تم تسجيل صوتك ✓';
          debateVoteBtn.disabled = true;
        } else {
          debateVoteBtn.textContent = 'سجّل صوتك في محكمة الأوت';
          debateVoteBtn.disabled = false;
        }
      }

      if (debateBarsEl) {
        debateBarsEl.innerHTML = '';
        debate.choices.forEach(function (choice) {
          const count = (state.counts && state.counts[choice.id]) || 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;

          const row = document.createElement('div');
          row.className = 'poll-bar-row';

          const meta = document.createElement('div');
          meta.className = 'poll-bar-meta';

          const lbl = document.createElement('span');
          lbl.textContent = choice.label;

          const pctEl = document.createElement('span');
          pctEl.dir = 'ltr';
          pctEl.textContent = pct + '% (' + count.toLocaleString('en-US') + ')';

          meta.appendChild(lbl);
          meta.appendChild(pctEl);

          const track = document.createElement('div');
          track.className = 'poll-bar-track';

          const fill = document.createElement('div');
          fill.className =
            'poll-bar-fill' + (choice.accent === 'crimson' ? ' poll-bar-fill--crimson' : '');
          fill.style.width = pct + '%';

          track.appendChild(fill);
          row.appendChild(meta);
          row.appendChild(track);
          debateBarsEl.appendChild(row);
        });
      }

      debateBox.hidden = false;
    }

    function renderNextEpisodeVote() {
      if (!nextSection || !nextVote || !nextVote.enabled || !Array.isArray(nextVote.options)) return;

      if (nextKickerEl && nextVote.sectionKicker) nextKickerEl.textContent = nextVote.sectionKicker;
      if (nextTitleEl && nextVote.sectionTitle) nextTitleEl.textContent = nextVote.sectionTitle;
      if (nextSubtitleEl && nextVote.subtitle) nextSubtitleEl.textContent = nextVote.subtitle;
      if (nextBadgeEl && nextVote.scheduleBadge) nextBadgeEl.textContent = nextVote.scheduleBadge;

      const state = pollState[nextPollId] || { counts: {}, total: 0 };
      const total = state.total || 0;
      const votedOption = getSavedVote(nextPollId);

      if (nextTotalEl) {
        nextTotalEl.textContent =
          total > 0 ? total.toLocaleString('en-US') + ' صوت مسجّل' : 'اختر موضوعك المفضل';
      }

      if (nextOptionsEl) {
        nextOptionsEl.innerHTML = '';
        nextVote.options.forEach(function (opt) {
          const count = (state.counts && state.counts[opt.id]) || 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'next-vote-option' + (votedOption === opt.id ? ' is-voted' : '');
          btn.disabled = Boolean(votedOption);

          const top = document.createElement('div');
          top.className = 'next-vote-option-top';

          const labelSpan = document.createElement('span');
          labelSpan.textContent = opt.label + (votedOption === opt.id ? ' ✓' : '');

          const pctSpan = document.createElement('span');
          pctSpan.className = 'next-vote-pct';
          pctSpan.dir = 'ltr';
          pctSpan.textContent = pct + '% (' + count.toLocaleString('en-US') + ')';

          top.appendChild(labelSpan);
          top.appendChild(pctSpan);

          const track = document.createElement('div');
          track.className = 'poll-bar-track';

          const fill = document.createElement('div');
          fill.className = 'poll-bar-fill';
          fill.style.width = pct + '%';

          track.appendChild(fill);
          btn.appendChild(top);
          btn.appendChild(track);

          btn.addEventListener('click', function () {
            submitVote(nextPollId, opt.id, nextFeedbackEl, renderNextEpisodeVote);
          });

          nextOptionsEl.appendChild(btn);
        });
      }

      nextSection.hidden = false;
    }

    async function submitVote(pollId, optionId, feedbackEl, onSuccessRender) {
      if (getSavedVote(pollId)) return;
      if (feedbackEl) {
        feedbackEl.textContent = 'جاري تسجيل صوتك...';
        feedbackEl.classList.remove('is-error');
        feedbackEl.hidden = false;
      }

      try {
        const res = await fetch('/api/polls', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pollId: pollId, optionId: optionId })
        });
        const payload = await res.json().catch(function () {
          return {};
        });
        if (!res.ok || !payload.ok) {
          if (feedbackEl) {
            feedbackEl.textContent =
              payload.error || 'التصويت المباشر متاح على رابط Cloudflare الرسمي للموقع.';
            feedbackEl.classList.add('is-error');
            feedbackEl.hidden = false;
          }
          return;
        }
        pollState[pollId] = { counts: payload.counts || {}, total: payload.total || 0 };
        setSavedVote(pollId, optionId);
        playRefereeWhistle();
        if (feedbackEl) {
          feedbackEl.textContent = 'تم تسجيل صوتك بنجاح!';
          feedbackEl.classList.remove('is-error');
          feedbackEl.hidden = false;
        }
        onSuccessRender();
      } catch (_) {
        if (feedbackEl) {
          feedbackEl.textContent = 'تعذر تسجيل الصوت حالياً. جرّب فتح الموقع عبر korafielout.pages.dev.';
          feedbackEl.classList.add('is-error');
          feedbackEl.hidden = false;
        }
      }
    }

    if (debateVoteBtn && debatePollId) {
      debateVoteBtn.onclick = function () {
        const activeBtn = document.querySelector('#opinion-choices .opinion-choice-btn[aria-checked="true"]');
        const optionId =
          (activeBtn && activeBtn.getAttribute('data-choice-id')) ||
          (debate.choices && debate.choices[0] && debate.choices[0].id) ||
          '1';
        submitVote(debatePollId, optionId, debateFeedbackEl, renderDebatePoll);
      };
    }

    renderDebatePoll();
    renderNextEpisodeVote();

    if (!window.fetch) return;
    fetch('/api/polls?ids=' + encodeURIComponent(pollIds.join(',')), {
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) return null;
        const ct = res.headers.get('content-type') || '';
        return ct.indexOf('application/json') !== -1 ? res.json() : null;
      })
      .then(function (payload) {
        if (!payload || !payload.polls) return;
        Object.keys(payload.polls).forEach(function (id) {
          pollState[id] = payload.polls[id];
        });
        renderDebatePoll();
        renderNextEpisodeVote();
      })
      .catch(function () {});
  }

  function applyRemoteConfig(data, remoteConfig, refreshOpinionFn) {
    if (!remoteConfig || typeof remoteConfig !== 'object') return;
    let changed = false;

    if (
      remoteConfig.debate &&
      data.featuredEpisode &&
      data.featuredEpisode.debate
    ) {
      const targetDebate = data.featuredEpisode.debate;
      const src = remoteConfig.debate;
      if (src.question) {
        targetDebate.question = src.question;
        changed = true;
      }
      if (src.pollId) {
        targetDebate.pollId = src.pollId;
        changed = true;
      }
      if (Array.isArray(targetDebate.choices) && targetDebate.choices.length >= 2) {
        if (src.choice1) {
          targetDebate.choices[0].label = src.choice1;
          changed = true;
        }
        if (src.choice2) {
          targetDebate.choices[1].label = src.choice2;
          changed = true;
        }
      }
    }

    if (
      remoteConfig.nextEpisodeVote &&
      data.nextEpisodeVote &&
      Array.isArray(remoteConfig.nextEpisodeVote.options) &&
      remoteConfig.nextEpisodeVote.options.length >= 2
    ) {
      if (remoteConfig.nextEpisodeVote.pollId) {
        data.nextEpisodeVote.pollId = remoteConfig.nextEpisodeVote.pollId;
      }
      data.nextEpisodeVote.options = remoteConfig.nextEpisodeVote.options;
      changed = true;
    }

    if (changed) {
      if (typeof refreshOpinionFn === 'function') refreshOpinionFn();
      setupLivePolls(data);
    }
  }

  function init() {
    const data = window.SHOW_DATA;
    if (!data) return;

    initStaticIcons();
    renderBrand(data.brand);
    renderUpcomingTrailer(data.upcomingTrailer);
    setupSpotlights(data);
    renderFeaturedEpisodes(data.featuredEpisodes, data.featuredEpisode);
    const hasOpinionSection = Boolean(document.getElementById('opinion-section'));
    const hasNextVoteSection = Boolean(document.getElementById('next-episode-vote-section'));
    const refreshOpinionFn = hasOpinionSection
      ? setupOpinionGenerator(data.featuredEpisode, data.brand)
      : null;
    renderPlatforms(data.platforms);
    setupArchiveToolbar(data);
    renderEpisodes(data.episodes, data.featuredEpisode);
    renderHallOfFame(data.hallOfFame, data.brand, data.episodes, data.featuredEpisode);
    setupModals(data.brand);
    setupCopyEmail(data.brand);
    const footerSuggestBtn = document.getElementById('footer-suggest-btn');
    if (footerSuggestBtn) {
      footerSuggestBtn.addEventListener('click', function () {
        openSuggestFlow(data.brand);
      });
    }
    setupThemePlayer(data.themeAudio);
    setupLiveViewsCounter(data);
    if (hasOpinionSection || hasNextVoteSection) {
      setupLivePolls(data);
      if (window.fetch) {
        fetch('/api/config', { headers: { Accept: 'application/json' } })
          .then(function (res) {
            if (!res.ok) return null;
            const ct = res.headers.get('content-type') || '';
            return ct.indexOf('application/json') !== -1 ? res.json() : null;
          })
          .then(function (payload) {
            if (payload && payload.config) {
              applyRemoteConfig(data, payload.config, refreshOpinionFn);
            }
          })
          .catch(function () {});
      }
    }
    setupScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
