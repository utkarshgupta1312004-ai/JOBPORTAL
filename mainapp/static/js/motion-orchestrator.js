/**
 * Hireflow Modern Motion & Interaction Orchestrator
 * High-performance spring animations, scroll reveals, interactive category filtering,
 * stat counters, and micro-interactions.
 */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    try {
      document.documentElement.classList.add('js-ready');
      initNavbarScroll();
      initHeroAnimations();
      initScrollReveals();
      initJobCategoryFiltering();
      initBookmarkToggles();
      initCardMotionPhysics();
      initStatCounters();
      initSmoothAnchorScroll();
    } catch (err) {
      console.warn('Motion orchestrator caught error:', err);
      document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
    }
  });

  /**
   * 1. Navbar Frosted Glass HUD Effect
   */
  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar-premium');
    if (!navbar) return;

    const onScroll = () => {
      if (window.scrollY > 20) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /**
   * 2. Hero Cinematic Text & Component Entrance
   */
  function initHeroAnimations() {
    const heroElements = document.querySelectorAll('.hero-section [data-reveal]');
    if (!heroElements.length) return;

    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('is-revealed');
      }, index * 80);
    });
  }

  /**
   * 3. Viewport Scroll Reveals with Staggered Cascades
   */
  function initScrollReveals() {
    const revealElements = document.querySelectorAll('[data-reveal]:not(.hero-section [data-reveal])');
    if (!revealElements.length) return;

    if (prefersReduced) {
      revealElements.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });

      revealElements.forEach(el => observer.observe(el));
    } else {
      revealElements.forEach(el => el.classList.add('is-revealed'));
    }
  }

  /**
   * 4. Interactive Live Job Category Filtering
   */
  function initJobCategoryFiltering() {
    const filterTabs = document.querySelectorAll('#jobFilterTabs .category-tab-btn');
    const jobCards = document.querySelectorAll('.job-item-wrapper');
    if (!filterTabs.length || !jobCards.length) return;

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const selectedFilter = tab.getAttribute('data-filter');

        jobCards.forEach(card => {
          const category = card.getAttribute('data-category') || 'tech';
          if (selectedFilter === 'all' || category === selectedFilter) {
            card.style.display = '';
            card.classList.add('is-revealed');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /**
   * 5. Interactive Bookmark / Save Toggle
   */
  function initBookmarkToggles() {
    const bookmarkBtns = document.querySelectorAll('.btn-bookmark');
    bookmarkBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.toggle('bookmarked');
        const icon = btn.querySelector('i');
        if (icon) {
          if (btn.classList.contains('bookmarked')) {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => {
              btn.style.transform = '';
            }, 200);
          } else {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
          }
        }
      });
    });
  }

  /**
   * 6. Framer Motion Card Physics: Hover Elevation & Tap Feedback
   */
  function initCardMotionPhysics() {
    const cards = document.querySelectorAll('.job-posting-card, .hero-main-card, .bento-category-card, .process-card');
    if (!cards.length) return;

    cards.forEach(card => {
      card.addEventListener('mousedown', () => {
        card.style.transform = 'scale(0.985)';
      });

      card.addEventListener('mouseup', () => {
        card.style.transform = '';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /**
   * 7. Live Stat Counter Animation
   */
  function initStatCounters() {
    const statCounters = document.querySelectorAll('.stat-number[data-target]');
    if (!statCounters.length) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            const suffix = el.getAttribute('data-suffix') || '';
            if (isNaN(target)) return;

            const duration = 1200;
            const startTime = performance.now();

            const updateCounter = (now) => {
              const progress = Math.min((now - startTime) / duration, 1);
              const ease = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(ease * target);
              el.textContent = current.toLocaleString() + suffix;

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                el.textContent = target.toLocaleString() + suffix;
              }
            };

            requestAnimationFrame(updateCounter);
            obs.unobserve(el);
          }
        });
      }, { threshold: 0.2 });

      statCounters.forEach(counter => observer.observe(counter));
    }
  }

  /**
   * 8. Smooth Internal Anchor Navigation
   */
  function initSmoothAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

})();
