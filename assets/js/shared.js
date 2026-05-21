/* ============================================================
   Anbogen AI Platform — Shared JavaScript / 共用邏輯
   Version: 1.0
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   Loading Screen / 載入畫面
   ────────────────────────────────────────── */
function initLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  if (!screen) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      screen.classList.add('hidden');
      setTimeout(() => { screen.style.display = 'none'; }, 600);
    }, 800);
  });
}

/* ──────────────────────────────────────────
   Navbar Scroll Behavior / 導覽列滾動
   ────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ──────────────────────────────────────────
   Mobile Menu / 行動選單
   ────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  if (!hamburger || !mobileMenu) return;

  const open = () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', open);
  if (mobileClose) mobileClose.addEventListener('click', close);

  // Close when clicking a link
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) close();
  });
}

/* ──────────────────────────────────────────
   Scroll-based Fade-in / 滾動動畫觀察器
   ────────────────────────────────────────── */
function initScrollAnimations() {
  const els = document.querySelectorAll(
    '.animate-fade-in, .animate-fade-in-left, .animate-fade-in-right'
  );
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -36px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ──────────────────────────────────────────
   Canvas Particle System / 粒子連線系統
   ────────────────────────────────────────── */
function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.r  = Math.random() * 1.8 + 0.4;
      this.a  = Math.random() * 0.45 + 0.08;
      this.c  = Math.random() > 0.65 ? '0,229,195' : '0,163,255';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height)  this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.c},${this.a})`;
      ctx.fill();
    }
  }

  function drawLines() {
    const MAX = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,163,255,${(1 - d / MAX) * 0.14})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animId = requestAnimationFrame(loop);
  }

  function init() {
    resize();
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 9000), 90);
    particles = Array.from({ length: count }, () => new Particle());
    cancelAnimationFrame(animId);
    loop();
  }

  const ro = new ResizeObserver(init);
  ro.observe(canvas);
  init();
}

/* ──────────────────────────────────────────
   Molecule Orbit Animation / 分子軌道
   ────────────────────────────────────────── */
function initMoleculeAnimation(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const canvas = document.createElement('canvas');
  Object.assign(canvas.style, {
    position: 'absolute', inset: '0',
    width: '100%', height: '100%',
    pointerEvents: 'none'
  });
  container.style.position = 'relative';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let t = 0;

  function resize() {
    canvas.width  = container.offsetWidth;
    canvas.height = container.offsetHeight;
  }

  const ORBITS = [
    { r: 72,  speed: 0.9, col: '0,163,255',  nCol: '0,163,255',  sz: 5, off: 0 },
    { r: 72,  speed: 0.9, col: '0,163,255',  nCol: '0,229,195',  sz: 4, off: Math.PI },
    { r: 120, speed: 0.5, col: '0,229,195',  nCol: '0,229,195',  sz: 4, off: Math.PI / 3 },
    { r: 120, speed: 0.5, col: '0,229,195',  nCol: '0,163,255',  sz: 3, off: Math.PI * 4 / 3 },
    { r: 170, speed: 0.3, col: '0,163,255',  nCol: '255,255,255',sz: 3, off: Math.PI / 6 },
  ];

  function draw() {
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // Central glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 32);
    g.addColorStop(0, 'rgba(0,163,255,0.35)');
    g.addColorStop(1, 'rgba(0,163,255,0)');
    ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2);
    ctx.fillStyle = g; ctx.fill();

    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,163,255,0.85)'; ctx.fill();

    ORBITS.forEach(o => {
      // Orbit ring
      ctx.beginPath();
      ctx.ellipse(cx, cy, o.r, o.r * 0.32, t * 0.06, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${o.col},0.12)`;
      ctx.lineWidth = 1; ctx.stroke();

      // Node position
      const angle = t * o.speed * 0.012 + o.off;
      const nx = cx + Math.cos(angle) * o.r;
      const ny = cy + Math.sin(angle) * o.r * 0.32;

      // Connection line
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(nx, ny);
      ctx.strokeStyle = `rgba(${o.nCol},0.14)`;
      ctx.lineWidth = 0.6; ctx.stroke();

      // Node glow
      const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, o.sz * 2.5);
      ng.addColorStop(0, `rgba(${o.nCol},0.6)`);
      ng.addColorStop(1, `rgba(${o.nCol},0)`);
      ctx.beginPath(); ctx.arc(nx, ny, o.sz * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = ng; ctx.fill();

      ctx.beginPath(); ctx.arc(nx, ny, o.sz, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${o.nCol},0.85)`; ctx.fill();
    });

    t++;
    requestAnimationFrame(draw);
  }

  new ResizeObserver(resize).observe(container);
  resize();
  draw();
}

/* ──────────────────────────────────────────
   Count-up Numbers / 數字累加動畫
   ────────────────────────────────────────── */
function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);

      const el       = entry.target;
      const target   = parseInt(el.dataset.count, 10);
      const prefix   = el.dataset.prefix || '';
      const suffix   = el.dataset.suffix || '';
      const duration = 2000;
      const start    = performance.now();

      (function update(now) {
        const p = Math.min((now - start) / duration, 1);
        const v = Math.floor((1 - Math.pow(1 - p, 3)) * target);
        el.textContent = prefix + v.toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(update);
      })(start);
    });
  }, { threshold: 0.5 });

  els.forEach(el => obs.observe(el));
}

/* ──────────────────────────────────────────
   Pipeline Step Animation / 流程步驟動畫
   ────────────────────────────────────────── */
function initPipelineAnimation() {
  const steps = document.querySelectorAll('.pipeline-step');
  if (!steps.length) return;

  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    steps.forEach((s, i) => setTimeout(() => s.classList.add('is-visible'), i * 140));
    obs.disconnect();
  }, { threshold: 0.25 });

  obs.observe(steps[0].closest('section') || steps[0]);
}

/* ──────────────────────────────────────────
   Page Transition / 頁面轉場
   ────────────────────────────────────────── */
function initPageTransitions() {
  // Fade in on arrival
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.4s ease';
    document.body.style.opacity    = '1';
  });

  // Fade out on departure (internal links only)
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href.startsWith('#') || href.startsWith('http') ||
        href.startsWith('mailto') || href.startsWith('tel')) return;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      const dest = this.href;
      document.body.style.opacity = '0';
      setTimeout(() => { window.location = dest; }, 320);
    });
  });
}

/* ──────────────────────────────────────────
   Active Nav Link / 當前頁面標記
   ────────────────────────────────────────── */
function initActiveNavLink() {
  const cur = window.location.pathname;
  document.querySelectorAll('.navbar-links a').forEach(link => {
    try {
      const lp = new URL(link.href).pathname;
      if (cur === lp || cur.endsWith(lp)) {
        link.style.color = 'var(--color-primary)';
      }
    } catch (_) {}
  });
}

/* ──────────────────────────────────────────
   Initialise Everything / 統一初始化
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initActiveNavLink();
  initCountUp();
  initPipelineAnimation();
  // initPageTransitions() — opt-in per page
});
