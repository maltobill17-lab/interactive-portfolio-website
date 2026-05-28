'use client';

import { useEffect, useRef } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface TrailPoint { x: number; y: number; vx: number; vy: number; speed: number; hue: number; }
interface Particle   { x: number; y: number; vx: number; vy: number; life: number; decay: number; size: number; hue: number; }
interface Ripple     { x: number; y: number; progress: number; hue: number; strength: number; }

// ─── Tuning ───────────────────────────────────────────────────────────────────
// Raise these to make effects bigger; speed boosts brightness/alpha only.

const TRAIL_LEN    = 72;
const PART_LIMIT   = 110;
const RIPPLE_LIMIT = 7;
const IDLE_MS      = 2500;
const CURSOR_LAG   = 0.10;
const HUE_SPEED    = 0.50;

const TRAIL_MAX_R  = 22;   // trail blob ceiling (px)
const BLOOM_MAX_R  = 110;  // ambient bloom ceiling
const CORE_MAX_R   = 28;   // inner core ceiling
const RIPPLE_MAX_R = 140;  // ripple ring base ceiling
const CA_MAX_OFF   = 5.5;  // chromatic aberration offset ceiling
const WOBBLE_AMP   = 2.2;  // turbulence amplitude

// ─── Utils ────────────────────────────────────────────────────────────────────

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function hyp(dx: number, dy: number) { return Math.sqrt(dx * dx + dy * dy); }
function clamp(v: number, lo: number, hi: number) { return v < lo ? lo : v > hi ? hi : v; }
function easeOut3(t: number) { const c = clamp(t, 0, 1); return 1 - (1 - c) ** 3; }

// ─── Component ───────────────────────────────────────────────────────────────

export default function CursorFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // ── Dimensions ──────────────────────────────────────────────────────────
    let W = 0, H = 0;
    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas!.width = W; canvas!.height = H;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── State ───────────────────────────────────────────────────────────────
    let rawX = -9999, rawY = -9999;
    let smX  = rawX,  smY  = rawY;
    let pvX  = rawX,  pvY  = rawY;
    let auroraX = rawX, auroraY = rawY; // extra-lag ambient orb
    let gHue = 180, idleA = 0, lastMove = -Infinity;
    let entered = false, frameN = 0, raf = 0;

    const trail:   TrailPoint[] = [];
    const parts:   Particle[]   = [];
    const ripples: Ripple[]     = [];

    // ── Helpers ─────────────────────────────────────────────────────────────
    function spawnParticle(
      x: number, y: number, vx: number, vy: number, hue: number,
      sz  = 1.5 + Math.random() * 2.5,
      dec = 0.018 + Math.random() * 0.022,
    ) {
      if (parts.length >= PART_LIMIT) parts.shift();
      parts.push({
        x, y, vx, vy, life: 1, decay: dec,
        size: clamp(sz, 0.5, 4),
        hue:  (hue + (Math.random() - 0.5) * 60 + 360) % 360,
      });
    }

    function burstAt(x: number, y: number, hue: number) {
      const n = 14 + Math.floor(Math.random() * 8);
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 + Math.random() * 0.45;
        const spd   = 1.0 + Math.random() * 3.5; // controlled velocity
        spawnParticle(
          x + (Math.random() - 0.5) * 8, y + (Math.random() - 0.5) * 8,
          Math.cos(angle) * spd, Math.sin(angle) * spd,
          hue, 1.5 + Math.random() * 3.0, 0.016 + Math.random() * 0.026,
        );
      }
    }

    // ── Events ──────────────────────────────────────────────────────────────
    const onMove = (e: MouseEvent) => {
      if (!entered) {
        smX = e.clientX; smY = e.clientY;
        pvX = smX; pvY = smY;
        auroraX = smX; auroraY = smY;
        entered = true;
      }
      rawX = e.clientX; rawY = e.clientY;
      lastMove = performance.now();
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]; if (!t) return;
      if (!entered) {
        smX = t.clientX; smY = t.clientY;
        pvX = smX; pvY = smY;
        auroraX = smX; auroraY = smY;
        entered = true;
      }
      rawX = t.clientX; rawY = t.clientY;
      lastMove = performance.now();
    };

    const onClick = (e: MouseEvent) => {
      if (ripples.length >= RIPPLE_LIMIT) ripples.shift();
      ripples.push({ x: e.clientX, y: e.clientY, progress: 0, hue: gHue, strength: 0.88 + Math.random() * 0.28 });
      burstAt(e.clientX, e.clientY, gHue);
    };

    window.addEventListener('mousemove', onMove,  { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('click',     onClick);

    // ── Render loop ──────────────────────────────────────────────────────────
    let prevTs = performance.now();

    const tick = (ts: number) => {
      raf = requestAnimationFrame(tick);
      const dt = clamp(ts - prevTs, 1, 50);
      prevTs = ts;
      frameN++;

      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      gHue = (gHue + HUE_SPEED) % 360;

      // Idle fade — starts invisible until first mouse move
      const msSince = ts - lastMove;
      const targetA = (!entered || msSince > IDLE_MS) ? 0 : 1;
      idleA = lerp(idleA, targetA, 0.04);

      // Lagged cursor spring
      smX = lerp(smX, rawX, CURSOR_LAG);
      smY = lerp(smY, rawY, CURSOR_LAG);
      const dx = smX - pvX, dy = smY - pvY;
      const spd = hyp(dx, dy);
      pvX = smX; pvY = smY;

      // Extra-lag aurora follower
      auroraX = lerp(auroraX, smX, 0.030);
      auroraY = lerp(auroraY, smY, 0.030);

      // Energy 0–1 — drives brightness/alpha; never raw pixel sizes
      const energy = clamp(spd / 15, 0, 1);

      // Trail sample
      if (trail.length >= TRAIL_LEN) trail.shift();
      trail.push({ x: smX, y: smY, vx: dx, vy: dy, speed: spd, hue: gHue });

      // Vapor mist on fast movement
      if (spd > 8 && frameN % 2 === 0 && Math.random() < clamp(spd / 20, 0, 0.85)) {
        spawnParticle(
          smX + (Math.random() - 0.5) * 10, smY + (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 1.0, -(0.4 + Math.random() * 1.0),
          gHue, 1.0 + Math.random() * 1.5, 0.018 + Math.random() * 0.018,
        );
      }

      // ── Clear ──────────────────────────────────────────────────────────────
      ctx.clearRect(0, 0, W, H);
      if (idleA < 0.003 && parts.length === 0 && ripples.length === 0) return;

      ctx.globalCompositeOperation = isDark ? 'lighter' : 'source-over';

      // ── Aurora follower — soft ambient presence ────────────────────────────
      if (entered && idleA > 0.02) {
        const aR = isDark ? 165 : 130;
        const aA = isDark ? 0.052 : 0.016;
        const ag = ctx.createRadialGradient(auroraX, auroraY, 0, auroraX, auroraY, aR);
        ag.addColorStop(0,   `hsla(${(gHue + 130) % 360}, 100%, 65%, ${aA * idleA})`);
        ag.addColorStop(0.5, `hsla(${(gHue + 65)  % 360}, 100%, 60%, ${aA * 0.38 * idleA})`);
        ag.addColorStop(1,   `hsla(${gHue},                100%, 55%, 0)`);
        ctx.fillStyle = ag;
        ctx.beginPath(); ctx.arc(auroraX, auroraY, aR, 0, Math.PI * 2); ctx.fill();
      }

      // ── Chromatic aberration (dark mode + fast movement) ──────────────────
      if (isDark && spd > 4 && trail.length > 6) {
        const caOff = clamp(spd * 0.32, 0, CA_MAX_OFF);
        for (let i = 10; i < trail.length; i++) {
          const pt = trail[i];
          const t  = i / trail.length;
          const sz = clamp((4 + pt.speed * 1.2) * t, 0.5, 10);
          const a  = t * 0.042 * idleA;
          if (sz < 0.8 || a < 0.003) continue;
          const norm = pt.speed > 0.2 ? 1 / pt.speed : 0;
          const ox = pt.vx * norm * caOff, oy = pt.vy * norm * caOff;

          const rg = ctx.createRadialGradient(pt.x + ox, pt.y + oy, 0, pt.x + ox, pt.y + oy, sz);
          rg.addColorStop(0, `hsla(4,   100%, 72%, ${a})`);
          rg.addColorStop(1, 'hsla(4,   100%, 60%, 0)');
          ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(pt.x + ox, pt.y + oy, sz, 0, Math.PI * 2); ctx.fill();

          const bg = ctx.createRadialGradient(pt.x - ox, pt.y - oy, 0, pt.x - ox, pt.y - oy, sz);
          bg.addColorStop(0, `hsla(187, 100%, 72%, ${a})`);
          bg.addColorStop(1, 'hsla(187, 100%, 60%, 0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(pt.x - ox, pt.y - oy, sz, 0, Math.PI * 2); ctx.fill();
        }
      }

      // ── Plasma trail ──────────────────────────────────────────────────────
      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i];
        const t  = i / trail.length; // 0 = oldest → 1 = newest

        // Organic tail drift (old points wobble, fresh head stays precise)
        const wobX = Math.sin(ts * 0.0019 + i * 0.38) * WOBBLE_AMP * (1 - t);
        const wobY = Math.cos(ts * 0.0016 + i * 0.33) * WOBBLE_AMP * 0.7 * (1 - t);

        // Size: base + capped speed contribution, hard ceiling
        const base  = isDark ? 9 : 6;
        const boost = clamp(pt.speed * 1.0, 0, 7); // speed adds max 7 px
        const sz    = clamp((base + boost) * (t * 0.72 + 0.28), 0.5, TRAIL_MAX_R);

        // Organic hue shimmer — aurora-like color variation
        const shimmer = Math.sin(ts * 0.0014 + i * 0.22) * 18;
        const hue     = (pt.hue + (1 - t) * 90 + shimmer + 360) % 360;

        // Speed → alpha boost (not size)
        const maxA = isDark
          ? 0.24 + energy * 0.16  // 0.24 → 0.40
          : 0.08 + energy * 0.05; // 0.08 → 0.13
        const a = t * t * maxA * idleA;
        if (sz < 0.8 || a < 0.003) continue;

        const sat = isDark ? '100%' : '75%';
        const lit = isDark ? '65%'  : '56%';

        const rg = ctx.createRadialGradient(pt.x + wobX, pt.y + wobY, 0, pt.x + wobX, pt.y + wobY, sz);
        rg.addColorStop(0,    `hsla(${hue},           ${sat}, ${lit}, ${a})`);
        rg.addColorStop(0.44, `hsla(${(hue + 48) % 360}, ${sat}, ${lit}, ${a * 0.44})`);
        rg.addColorStop(1,    `hsla(${(hue + 96) % 360}, ${sat}, ${lit}, 0)`);
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(pt.x + wobX, pt.y + wobY, sz, 0, Math.PI * 2); ctx.fill();
      }

      // ── Luminous holographic wire ─────────────────────────────────────────
      // A smooth bezier through all trail points — the plasma-filament spine
      if (trail.length > 4 && idleA > 0.04) {
        const oldest = trail[0], newest = trail[trail.length - 1];
        const wireA  = (isDark ? 0.50 : 0.20) * idleA * (0.4 + energy * 0.6);

        const lg = ctx.createLinearGradient(oldest.x, oldest.y, newest.x, newest.y);
        lg.addColorStop(0,    `hsla(${oldest.hue},          100%, 80%, 0)`);
        lg.addColorStop(0.55, `hsla(${(gHue + 30) % 360},   100%, 85%, ${wireA * 0.5})`);
        lg.addColorStop(1,    `hsla(${gHue},                100%, 92%, ${wireA})`);

        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          const p = trail[i - 1], c = trail[i];
          ctx.quadraticCurveTo(p.x, p.y, (p.x + c.x) / 2, (p.y + c.y) / 2);
        }
        ctx.strokeStyle = lg;
        ctx.lineWidth   = isDark ? 1.1 : 0.7;
        ctx.stroke();
      }

      // ── Cursor glow (bloom + bright core) ────────────────────────────────
      if (idleA > 0.01 && entered) {
        // Outer ambient bloom
        const bR = clamp(65 + energy * 45, 65, BLOOM_MAX_R);
        const bA = isDark
          ? 0.11 + energy * 0.07  // 0.11 → 0.18
          : 0.028 + energy * 0.018; // 0.028 → 0.046
        const blm = ctx.createRadialGradient(smX, smY, 0, smX, smY, bR);
        blm.addColorStop(0,   `hsla(${gHue},            100%, 70%, ${bA * idleA})`);
        blm.addColorStop(0.5, `hsla(${(gHue + 55) % 360}, 100%, 65%, ${bA * 0.36 * idleA})`);
        blm.addColorStop(1,   `hsla(${(gHue + 110) % 360}, 100%, 60%, 0)`);
        ctx.fillStyle = blm;
        ctx.beginPath(); ctx.arc(smX, smY, bR, 0, Math.PI * 2); ctx.fill();

        // Inner bright core
        const cR = clamp(14 + energy * 14, 14, CORE_MAX_R);
        const cA = isDark
          ? 0.58 + energy * 0.28  // 0.58 → 0.86
          : 0.16 + energy * 0.10; // 0.16 → 0.26
        const cor = ctx.createRadialGradient(smX, smY, 0, smX, smY, cR);
        cor.addColorStop(0,   `hsla(${gHue}, 100%, 92%, ${cA * idleA})`);
        cor.addColorStop(0.6, `hsla(${gHue}, 100%, 72%, ${cA * 0.24 * idleA})`);
        cor.addColorStop(1,   `hsla(${gHue}, 100%, 60%, 0)`);
        ctx.fillStyle = cor;
        ctx.beginPath(); ctx.arc(smX, smY, cR, 0, Math.PI * 2); ctx.fill();
      }

      // ── Particles ─────────────────────────────────────────────────────────
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.97; p.vy += 0.04; // gravity arc
        p.life -= p.decay;
        if (p.life <= 0) { parts.splice(i, 1); continue; }

        const a = p.life * p.life * (isDark ? 0.62 : 0.18) * idleA;
        if (a < 0.004) continue;

        const pg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        pg.addColorStop(0, `hsla(${p.hue}, 100%, 85%, ${a})`);
        pg.addColorStop(1, `hsla(${p.hue}, 100%, 65%, 0)`);
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }

      // ── Ripples — liquid-glass, 3 staggered rings ─────────────────────────
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.progress = Math.min(1, r.progress + 0.019 * r.strength * (dt / 16));
        if (r.progress >= 1) { ripples.splice(i, 1); continue; }

        const ease = easeOut3(r.progress);

        // Inner energy flash
        if (r.progress < 0.30) {
          const fR = clamp(ease * 48 * r.strength, 1, 52);
          const fA = (1 - r.progress / 0.30) * (isDark ? 0.42 : 0.12);
          const fg = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, fR);
          fg.addColorStop(0, `hsla(${r.hue}, 100%, 95%, ${fA})`);
          fg.addColorStop(1, `hsla(${r.hue}, 100%, 75%, 0)`);
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(r.x, r.y, fR, 0, Math.PI * 2); ctx.fill();
        }

        // 3 rings — staggered for liquid ripple depth
        for (let ring = 0; ring < 3; ring++) {
          const rP  = Math.max(0, r.progress - ring * 0.11);
          if (rP <= 0) continue;
          const rE  = easeOut3(rP);
          const rad = clamp(rE * (RIPPLE_MAX_R + ring * 28) * r.strength, 1, RIPPLE_MAX_R + 28);
          const lA  = (1 - rP) * (isDark ? 0.48 : 0.16) / (ring + 1);
          if (lA < 0.004 || rad < 1) continue;
          ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${(r.hue + ring * 36) % 360}, 100%, ${isDark ? 74 : 53}%, ${lA})`;
          ctx.lineWidth   = Math.max(0.4, 2.4 - ring * 0.55 - rP * 1.3);
          ctx.stroke();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize',    resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('click',     onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position:      'fixed',
        inset:         0,
        width:         '100%',
        height:        '100%',
        pointerEvents: 'none',
        zIndex:        9998,
      }}
    />
  );
}
