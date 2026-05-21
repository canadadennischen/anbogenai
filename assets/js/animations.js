/* ============================================================
   Anbogen AI Platform — Animation Logic / 動畫邏輯
   Version: 1.0
   (Extended per-page animations; shared.js must load first)
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   Data Bar Reveal / 資料列百分比動畫
   ────────────────────────────────────────── */
function initDataBars(panelSelector) {
  const panel = document.querySelector(panelSelector || '.visual-panel');
  if (!panel) return;

  const bars = panel.querySelectorAll('.data-bar');
  // Store target widths then reset to 0
  const targets = Array.from(bars).map(b => b.style.width || '0%');
  bars.forEach(b => { b.style.width = '0%'; b.style.transition = 'width 1.4s cubic-bezier(0.4,0,0.2,1)'; });

  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    bars.forEach((b, i) => setTimeout(() => { b.style.width = targets[i]; }, i * 140));
    obs.disconnect();
  }, { threshold: 0.3 });
  obs.observe(panel);
}

/* ──────────────────────────────────────────
   Typing Effect / 打字效果（optional hero sub-label）
   ────────────────────────────────────────── */
function initTypingEffect(elementId, strings, speed) {
  const el = document.getElementById(elementId);
  if (!el || !strings.length) return;

  let si = 0, ci = 0, deleting = false;
  speed = speed || 80;

  function type() {
    const current = strings[si];
    if (deleting) {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; si = (si + 1) % strings.length; }
      setTimeout(type, speed / 2);
    } else {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; setTimeout(type, 1800); }
      else setTimeout(type, speed);
    }
  }
  type();
}

/* ──────────────────────────────────────────
   Staggered Card Reveal / 卡片錯開進入
   ────────────────────────────────────────── */
function initStaggerCards(containerSelector) {
  const cards = document.querySelectorAll(`${containerSelector || '.tech-cards-grid'} > *`);
  if (!cards.length) return;

  cards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(24px)'; });

  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    cards.forEach((c, i) => {
      setTimeout(() => {
        c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        c.style.opacity    = '1';
        c.style.transform  = 'translateY(0)';
      }, i * 120);
    });
    obs.disconnect();
  }, { threshold: 0.15 });

  obs.observe(cards[0].closest('section') || cards[0]);
}

/* ──────────────────────────────────────────
   Scan Line Effect / 掃描線效果（data panels）
   ────────────────────────────────────────── */
function initScanLine(panelSelector) {
  const panel = document.querySelector(panelSelector);
  if (!panel) return;

  panel.style.position = 'relative';
  panel.style.overflow = 'hidden';

  const line = document.createElement('div');
  Object.assign(line.style, {
    position:   'absolute',
    left:       '0', right: '0',
    height:     '1px',
    background: 'linear-gradient(90deg, transparent, rgba(0,163,255,0.5), transparent)',
    animation:  'scanLine 4s ease-in-out infinite',
    pointerEvents: 'none',
    top: '0'
  });
  panel.appendChild(line);
}

/* ──────────────────────────────────────────
   Hero Gradient Shift / Hero 背景微動
   ────────────────────────────────────────── */
function initHeroGradientShift(heroId) {
  const hero = document.getElementById(heroId || 'hero');
  if (!hero) return;

  let angle = 135;
  function shift() {
    angle = (angle + 0.04) % 360;
    // Subtle hue shift via CSS custom property
    hero.style.setProperty('--hero-angle', angle + 'deg');
    requestAnimationFrame(shift);
  }
  shift();
}

/* ──────────────────────────────────────────
   Auto-init on DOM Ready
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initDataBars();
  initScanLine('.visual-panel');
  // Per-page calls (initParticles, initMoleculeAnimation) are in each HTML file
});
