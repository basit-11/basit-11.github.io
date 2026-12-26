/* ============================================================
   Abdul Basit Ali — Scroll, Tilt, Typing & Ambient Animations
   Pure Vanilla JavaScript
   ============================================================ */

(function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------
     1. Animated Typing Effect for Hero Professional Role
     ---------------------------------------------------------- */
  function initTypingEffect() {
    const target = document.getElementById('typed-role');
    if (!target || prefersReducedMotion) return;

    const roles = [
      'Software Engineering Student',
      'Web Development Learner',
      'Frontend Practice Builder',
      'Future Tech Entrepreneur',
    ];

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;
    let timerId = 0;

    function tick() {
      const current = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
      }

      let delay = isDeleting ? 34 : 58;

      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 2200;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 360;
      }

      timerId = window.setTimeout(tick, delay);
    }

    // Start after initial hero entry settles
    timerId = window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2200);

    window.addEventListener('beforeunload', () => clearTimeout(timerId));
  }

  /* ----------------------------------------------------------
     2. Scroll Reveal Observer (with subtle stagger)
     ---------------------------------------------------------- */
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.revealDelay || 0);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('is-visible');
          obs.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    // Assign subtle stagger within grids
    document.querySelectorAll('.skills-grid, .projects-grid, .timeline').forEach((group) => {
      const children = group.querySelectorAll('.reveal');
      children.forEach((child, idx) => {
        child.dataset.revealDelay = String(Math.min(idx * 65, 280));
      });
    });

    elements.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------
     3. Subtle 3D Tilt Hover on Cards (Pointer devices only)
     ---------------------------------------------------------- */
  function initTiltCards() {
    if (prefersReducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const cards = document.querySelectorAll('.tilt-card');
    const maxTilt = 5;

    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        const rotateY = (relX - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - relY) * maxTilt * 2;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------
     4. Subtle Hero Portrait Parallax
     ---------------------------------------------------------- */
  function initHeroParallax() {
    if (prefersReducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const stage = document.querySelector('.portrait-stage');
    if (!stage) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = ((e.clientX / window.innerWidth) - 0.5) * 14;
        targetY = ((e.clientY / window.innerHeight) - 0.5) * 10;
      },
      { passive: true }
    );

    function animate() {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      stage.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(animate);
    }
    rafId = requestAnimationFrame(animate);

    window.addEventListener('beforeunload', () => cancelAnimationFrame(rafId));
  }

  /* ----------------------------------------------------------
     5. Timeline Vertical Progress Rail
     ---------------------------------------------------------- */
  function initTimelineProgress() {
    const timeline = document.getElementById('timeline');
    const progressBar = document.getElementById('timeline-progress');
    if (!timeline || !progressBar) return;

    if (prefersReducedMotion) {
      progressBar.style.height = '100%';
      return;
    }

    let ticking = false;

    function updateProgress() {
      const rect = timeline.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.78;
      const total = rect.height;
      const scrolled = Math.max(0, Math.min(total, start - rect.top));
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      progressBar.style.height = `${pct.toFixed(1)}%`;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* ----------------------------------------------------------
     6. Subtle Ambient Particle Canvas inside "Beyond The Code"
     ---------------------------------------------------------- */
  function initGoalsParticles() {
    const canvas = document.getElementById('goals-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const panel = canvas.parentElement;
    if (!panel) return;

    let width = 0;
    let height = 0;
    let isInView = false;
    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00024,
      r: 1 + (i % 3) * 0.65,
      color: i % 2 === 0 ? 'rgba(66, 133, 255, 0.45)' : 'rgba(136, 85, 255, 0.42)',
    }));

    function resize() {
      const rect = panel.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = 1;
          if (p.x > 1) p.x = 0;
          if (p.y < 0) p.y = 1;
          if (p.y > 1) p.y = 0;
        }
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    resize();
    draw();
    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) draw();
    }, { passive: true });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0] ? entries[0].isIntersecting : false;
      },
      { threshold: 0.05 }
    );
    io.observe(panel);

    function loop() {
      if (isInView && !document.hidden) {
        draw();
      }
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    window.addEventListener('beforeunload', () => cancelAnimationFrame(rafId));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initScrollReveals();
    initTiltCards();
    initHeroParallax();
    initTimelineProgress();
    initGoalsParticles();
  });
})();
