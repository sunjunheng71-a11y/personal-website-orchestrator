'use strict';

(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('.scene'));
  const mapNodes = Array.from(document.querySelectorAll('.map-node'));
  const splash = document.getElementById('splash');
  let activeCassette = null;
  let splashTimer = null;
  let splashClosed = false;
  let splashReady = false;

  function setActiveScene(id) {
    sections.forEach((section) => {
      section.classList.toggle('is-active', section.id === id);
    });

    mapNodes.forEach((node) => {
      const isActive = node.dataset.target === id;
      node.classList.toggle('active', isActive);
      if (isActive) {
        node.setAttribute('aria-current', 'true');
      } else {
        node.removeAttribute('aria-current');
      }
    });
  }

  function markSplashReady() {
    if (!splash || splashReady) {
      return;
    }
    splashReady = true;
    splash.classList.add('is-ready');
    const enterButton = document.getElementById('enter-button');
    if (enterButton) {
      enterButton.disabled = false;
      enterButton.focus();
    }
  }

  function closeSplash() {
    if (splashClosed || !splash || !splashReady) {
      return;
    }
    splashClosed = true;
    window.clearTimeout(splashTimer);
    splash.classList.add('hidden');
    window.removeEventListener('keydown', handleSplashKey);
  }

  function handleSplashKey(event) {
    if (event.key === 'F5' || event.key === 'F12' || event.ctrlKey || event.metaKey) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      closeSplash();
    }
  }

  function initSplash() {
    if (!splash) {
      return;
    }
    const enterButton = document.getElementById('enter-button');
    if (enterButton) {
      enterButton.addEventListener('click', closeSplash, { passive: true });
    }
    window.addEventListener('keydown', handleSplashKey, { passive: true });
    splashTimer = window.setTimeout(markSplashReady, reduceMotion ? 350 : 2400);
  }

  function initMinimap() {
    mapNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const target = document.getElementById(node.dataset.target);
        if (!target) {
          return;
        }
        target.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }, { passive: true });
    });

    if (!('IntersectionObserver' in window)) {
      setActiveScene('home');
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveScene(entry.target.id);
        }
      });
    }, {
      threshold: 0.5
    });

    sections.forEach((section) => observer.observe(section));
  }

  function toggleCassette(cassette) {
    const shouldFlip = !cassette.classList.contains('flipped');
    if (activeCassette && activeCassette !== cassette) {
      activeCassette.classList.remove('flipped');
      activeCassette.setAttribute('aria-pressed', 'false');
    }
    cassette.classList.toggle('flipped', shouldFlip);
    cassette.setAttribute('aria-pressed', shouldFlip ? 'true' : 'false');
    activeCassette = shouldFlip ? cassette : null;
  }

  function initCassettes() {
    document.querySelectorAll('.cassette').forEach((cassette) => {
      cassette.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
          return;
        }
        toggleCassette(cassette);
      }, { passive: true });

      cassette.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
          return;
        }
        event.preventDefault();
        toggleCassette(cassette);
      });
    });
  }

  function initCursor() {
    // Use only the native CSS sword cursor. Do not render a second follower element,
    // otherwise visitors see two swords on screen.
    if (reduceMotion) {
      return;
    }
    document.body.classList.add('pixel-cursor');
  }

  function initRecords() {
    const records = Array.from(document.querySelectorAll('.record-card'));
    const nowPlaying = document.getElementById('now-playing');
    let activeRecord = null;

    records.forEach((record) => {
      record.addEventListener('click', () => {
        const listenUrl = record.dataset.listenUrl;
        if (activeRecord && activeRecord !== record) {
          activeRecord.classList.remove('is-playing');
          activeRecord.setAttribute('aria-pressed', 'false');
        }
        record.classList.add('is-playing');
        record.setAttribute('aria-pressed', 'true');
        activeRecord = record;
        if (listenUrl) {
          if (nowPlaying) {
            nowPlaying.textContent = '正在打开: ' + record.dataset.song + '。如果没有跳转，请使用备用链接: ';
            const fallbackLink = document.createElement('a');
            fallbackLink.href = listenUrl;
            fallbackLink.target = '_blank';
            fallbackLink.rel = 'noopener noreferrer';
            fallbackLink.textContent = '打开';
            nowPlaying.appendChild(fallbackLink);
          }
          window.open(listenUrl, '_blank', 'noopener,noreferrer');
        } else if (nowPlaying) {
          nowPlaying.textContent = '正在打开: ' + record.dataset.song;
        }
      }, { passive: true });
    });
  }

  function initStackScroll() {
    if (reduceMotion || sections.length === 0) return;

    // Assign z-index so later sections stack on top of earlier ones
    sections.forEach((scene, i) => {
      scene.style.setProperty('--stack-index', i + 1);
    });

    function updateStack() {
      const vh = window.innerHeight;
      sections.forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const h = scene.offsetHeight;
        // progress 0→1: how far the scene has scrolled past its own top
        const raw = -rect.top / Math.max(1, h - vh);
        const progress = Math.max(0, Math.min(1, raw));
        scene.style.setProperty('--stack-progress', progress.toFixed(3));
      });
    }

    window.addEventListener('scroll', updateStack, { passive: true });
    updateStack();
  }

  initSplash();
  initMinimap();
  initCassettes();
  initCursor();
  initRecords();
  initStackScroll();
})();
