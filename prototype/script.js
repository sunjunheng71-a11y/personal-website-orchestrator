'use strict';

(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('.scene'));
  const mapNodes = Array.from(document.querySelectorAll('.map-node'));
  const splash = document.getElementById('splash');
  const cursor = document.getElementById('cursor-dot');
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

    if (cursor) {
      cursor.className = 'cursor-dot visible cursor-' + id;
    }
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
    if (reduceMotion || !cursor) {
      return;
    }

    document.body.classList.add('pixel-cursor');

    let x = -24;
    let y = -24;
    let frame = 0;

    function paintCursor() {
      frame = 0;
      cursor.style.setProperty('--cursor-x', x + 'px');
      cursor.style.setProperty('--cursor-y', y + 'px');
      cursor.classList.add('visible');
    }

    window.addEventListener('mousemove', (event) => {
      x = event.clientX - 6;
      y = event.clientY - 6;
      if (!frame) {
        frame = window.requestAnimationFrame(paintCursor);
      }
    }, { passive: true });

    document.addEventListener('pointerover', (event) => {
      if (event.target.closest('button, a, .cassette, .note-card')) {
        cursor.classList.add('is-active');
      }
    }, { passive: true });

    document.addEventListener('pointerout', (event) => {
      if (event.target.closest('button, a, .cassette, .note-card')) {
        cursor.classList.remove('is-active');
      }
    }, { passive: true });
  }

  initSplash();
  initMinimap();
  initCassettes();
  initCursor();
})();
