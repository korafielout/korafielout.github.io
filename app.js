/**
 * كورة في الأوت — Mini Show Hub Logic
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
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m5.6 5.6 2.8 2.8"/><path d="m15.6 15.6 2.8 2.8"/><path d="m18.4 5.6-2.8 2.8"/><path d="m8.4 15.6-2.8 2.8"/></svg>'
  };

  let lastFocusedElement = null;
  let countdownInterval = null;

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
    if (badgeEl && brand.badge) badgeEl.textContent = brand.badge;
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

  function renderFeaturedEpisode(ep) {
    if (!ep) return;

    const coverEl = document.getElementById('featured-cover');
    const titleEl = document.getElementById('featured-title');
    const summaryEl = document.getElementById('featured-summary');
    const watchBtn = document.getElementById('featured-watch-btn');
    const sourcesBtn = document.getElementById('featured-sources-btn');
    const badgeEl = document.getElementById('featured-badge');
    const livePillEl = document.getElementById('featured-live-pill');
    const countdownBox = document.getElementById('countdown-box');
    const countdownTimer = document.getElementById('countdown-timer');
    const ctaText = document.getElementById('featured-cta-text');

    if (coverEl) {
      coverEl.src = ep.cover;
      coverEl.alt = 'غلاف: ' + ep.title;
      applyImageFallback(coverEl, ep.title);
    }
    if (titleEl) titleEl.textContent = ep.title;
    if (summaryEl) summaryEl.textContent = ep.summary;
    if (watchBtn && ep.watchUrl) watchBtn.href = ep.watchUrl;

    if (sourcesBtn) {
      sourcesBtn.addEventListener('click', function () {
        openSourcesModal(ep.title, ep.sources || []);
      });
    }

    const targetMs = Date.parse(ep.releaseIso);

    function updateCountdownState() {
      const nowMs = Date.now();
      const remainingMs = Number.isFinite(targetMs) ? targetMs - nowMs : 0;

      if (remainingMs > 0) {
        if (badgeEl) badgeEl.textContent = ep.badgeBeforeRelease || 'الحلقة الجديدة';
        if (ctaText) ctaText.textContent = ep.ctaBeforeRelease || 'توجّه لقناة يوتيوب وتابع العرض';
        if (livePillEl) livePillEl.hidden = true;
        if (countdownBox) countdownBox.hidden = false;
        if (countdownTimer) countdownTimer.textContent = formatDuration(remainingMs);
        return false;
      }

      if (badgeEl) badgeEl.textContent = ep.badgeAfterRelease || 'متاحة الآن';
      if (ctaText) ctaText.textContent = ep.ctaAfterRelease || 'شاهد الحلقة الآن';
      if (livePillEl) livePillEl.hidden = false;
      if (countdownBox) countdownBox.hidden = true;

      const archiveFeaturedBadge = document.querySelector('[data-episode-badge="' + ep.id + '"]');
      if (archiveFeaturedBadge) {
        archiveFeaturedBadge.textContent = ep.badgeAfterRelease || 'متاحة الآن';
      }

      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      return true;
    }

    const isReleased = updateCountdownState();
    if (!isReleased) {
      countdownInterval = setInterval(updateCountdownState, 1000);
    }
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

  function renderEpisodes(episodes, featuredEpisode) {
    const grid = document.getElementById('episodes-grid');
    if (!grid || !Array.isArray(episodes)) return;

    const targetMs = featuredEpisode ? Date.parse(featuredEpisode.releaseIso) : 0;
    const isFeaturedReleased = !Number.isFinite(targetMs) || Date.now() >= targetMs;

    grid.innerHTML = '';
    episodes.forEach(function (ep) {
      const card = document.createElement('article');
      card.className = 'comic-card episode-card';

      const posterLink = document.createElement('a');
      posterLink.className = 'episode-poster-wrap';
      posterLink.href = ep.watchUrl;
      posterLink.target = '_blank';
      posterLink.rel = 'noopener noreferrer';
      posterLink.setAttribute('aria-label', 'مشاهدة: ' + ep.title);

      if (ep.badge) {
        const badge = document.createElement('span');
        badge.className = 'comic-stamp comic-stamp--crimson episode-badge-pin';
        badge.setAttribute('data-episode-badge', ep.id);
        if (featuredEpisode && ep.id === featuredEpisode.id && isFeaturedReleased) {
          badge.textContent = featuredEpisode.badgeAfterRelease || 'متاحة الآن';
        } else {
          badge.textContent = ep.badge;
        }
        posterLink.appendChild(badge);
      }

      const frame = document.createElement('div');
      frame.className = 'poster-frame';
      frame.dataset.fallbackTitle = ep.title;

      const img = document.createElement('img');
      img.src = ep.cover;
      img.alt = 'غلاف حلقة: ' + ep.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      applyImageFallback(img, ep.title);

      frame.appendChild(img);
      posterLink.appendChild(frame);

      const body = document.createElement('div');
      body.className = 'episode-card-body';

      const title = document.createElement('h3');
      title.className = 'episode-card-title';
      title.textContent = ep.title;

      const actions = document.createElement('div');
      actions.className = 'episode-card-actions';

      const watchLink = document.createElement('a');
      watchLink.className = 'comic-btn comic-btn--gold';
      watchLink.href = ep.watchUrl;
      watchLink.target = '_blank';
      watchLink.rel = 'noopener noreferrer';
      watchLink.innerHTML =
        '<span class="btn-icon" aria-hidden="true">' + ICONS.play + '</span><span>شاهد الحلقة</span>';

      const sourcesBtn = document.createElement('button');
      sourcesBtn.type = 'button';
      sourcesBtn.className = 'comic-btn comic-btn--cream';
      sourcesBtn.innerHTML =
        '<span class="btn-icon" aria-hidden="true">' + ICONS.archive + '</span><span>المصادر</span>';
      sourcesBtn.addEventListener('click', function () {
        openSourcesModal(ep.title, ep.sources || []);
      });

      actions.appendChild(watchLink);
      actions.appendChild(sourcesBtn);

      body.appendChild(title);
      body.appendChild(actions);

      card.appendChild(posterLink);
      card.appendChild(body);
      grid.appendChild(card);
    });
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

    items.forEach(function (src) {
      const li = document.createElement('li');
      li.textContent = src;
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

    const openSuggestBtn = document.getElementById('open-suggest-btn');
    if (openSuggestBtn) {
      openSuggestBtn.addEventListener('click', function () {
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

    if (suggestForm) {
      suggestForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const vals = getFormValues();
        if (!vals.topic || !vals.angle) {
          showFeedback('من فضلك اكتب اسم اللاعب أو الموضوع والسؤال اللي عايز نحقق فيه.', true);
          return;
        }
        const email = (brand && brand.email) || 'korafielout@gmail.com';
        const subject = 'اقتراح حلقة: ' + vals.topic;
        const body = buildFormattedSuggestion(vals);
        const mailtoUrl =
          'mailto:' +
          encodeURIComponent(email) +
          '?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);

        showFeedback('تم تجهيز مسودة البريد الإلكتروني. يمكنك أيضاً استخدام زر نسخ الاقتراح.', false);
        window.location.href = mailtoUrl;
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

  function initStaticIcons() {
    setIcon(document.getElementById('countdown-icon'), 'clock');
    setIcon(document.getElementById('featured-play-icon'), 'play');
    setIcon(document.getElementById('featured-sources-icon'), 'archive');
    setIcon(document.getElementById('suggest-btn-icon'), 'spark');
    setIcon(document.getElementById('footer-mail-icon'), 'mail');
    setIcon(document.getElementById('footer-copy-icon'), 'copy');
    setIcon(document.getElementById('suggest-mail-icon'), 'mail');
    setIcon(document.getElementById('suggest-copy-icon'), 'copy');
  }

  function init() {
    const data = window.SHOW_DATA;
    if (!data) return;

    initStaticIcons();
    renderBrand(data.brand);
    renderFeaturedEpisode(data.featuredEpisode);
    renderPlatforms(data.platforms);
    renderEpisodes(data.episodes, data.featuredEpisode);
    setupModals(data.brand);
    setupCopyEmail(data.brand);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
