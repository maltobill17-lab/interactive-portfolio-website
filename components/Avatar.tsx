'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export type AvatarState = 'idle' | 'thinking' | 'happy';

interface AvatarProps {
  state?: AvatarState;
  size?: number;
}

// ─── Video: Avatar2.mp4 — 2560×1440 source, 101 frames at 24fps ───────────────
const TOTAL_FRAMES = 101;

// Square crop region in source pixels.
// sx=460 shifts crop right so face (≈x1120) renders slightly left of circle center.
// Watermark sits at x≈2460, safely outside crop ending at x=460+1440=1900.
const CROP = { sx: 460, sy: 0, sw: 1440, sh: 1440 } as const;

function frameSrc(n: number) {
  return `/avatar-frames/frame-${String(n).padStart(4, '0')}.webp`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Avatar({ state = 'idle', size = 200 }: AvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const framesMap    = useRef<Map<number, HTMLImageElement>>(new Map());
  const virtualPos   = useRef(0.5);
  const targetPos    = useRef(0.5);
  const rafRef       = useRef<number | undefined>(undefined);
  const [ready, setReady]       = useState(false);
  const [progress, setProgress] = useState(0);

  // ── Preload all frames ─────────────────────────────────────────────────────
  useEffect(() => {
    let loaded = 0;
    for (let n = 1; n <= TOTAL_FRAMES; n++) {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded++;
        setProgress(loaded);
        if (loaded === TOTAL_FRAMES) setReady(true);
      };
      img.src = frameSrc(n);
      framesMap.current.set(n, img);
    }
    return () => {
      framesMap.current.forEach((img) => { img.onload = null; img.onerror = null; });
    };
  }, []);

  // ── Mouse tracking ─────────────────────────────────────────────────────────
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) {
        targetPos.current = e.clientX / window.innerWidth;
        return;
      }
      const rect = el.getBoundingClientRect();
      const avatarCenterX = rect.left + rect.width / 2;
      const dx = e.clientX - avatarCenterX;
      const range = window.innerWidth * 0.8;
      targetPos.current = Math.max(0, Math.min(1, 0.5 + dx / range));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // ── Canvas render loop ─────────────────────────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const S = canvas.width;

    const tick = () => {
      virtualPos.current += (targetPos.current - virtualPos.current) * 0.08;

      // Map virtual position (0→1) linearly to frame (1→TOTAL_FRAMES)
      const frameNum = Math.round(1 + virtualPos.current * (TOTAL_FRAMES - 1));
      const img = framesMap.current.get(Math.max(1, Math.min(TOTAL_FRAMES, frameNum)));

      if (img?.complete && img.naturalWidth > 0) {
        ctx.clearRect(0, 0, S, S);
        ctx.save();

        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
        ctx.clip();

        // yShift 0.02 ≈ 16px on 800px canvas → face center lands at ~26% of circle height
        const yShift = Math.round(S * 0.02);
        ctx.fillStyle = '#cccccc';
        ctx.fillRect(0, 0, S, S);

        ctx.drawImage(img, CROP.sx, CROP.sy, CROP.sw, CROP.sh, 0, yShift, S, S);

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [ready]);

  // ── Glow ring ──────────────────────────────────────────────────────────────
  const ringAnimate =
    state === 'thinking'
      ? { boxShadow: ['0 0 10px rgba(96,165,250,0.5)', '0 0 30px rgba(96,165,250,0.9)', '0 0 10px rgba(96,165,250,0.5)'] }
      : { boxShadow: ['0 0 6px rgba(96,165,250,0.2)', '0 0 18px rgba(96,165,250,0.5)', '0 0 6px rgba(96,165,250,0.2)'] };

  // ── Fallback image geometry (shown during frame loading) ───────────────────
  const scale   = size / CROP.sw;
  const imgW    = Math.round(2560 * scale);
  const imgH    = Math.round(1440 * scale);
  const imgLeft = Math.round(-CROP.sx * scale);
  const imgTop  = Math.round(-CROP.sy * scale + size * 0.02);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>

      {/* Glow ring */}
      <motion.div
        style={{
          position: 'absolute',
          inset: -2,
          borderRadius: '50%',
          border: '1.5px solid rgba(96,165,250,0.5)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
        animate={ringAnimate}
        transition={{ duration: state === 'thinking' ? 1.1 : 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Fallback while loading — shows front-facing frame */}
      {!ready && (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'absolute',
            inset: 0,
            background: '#d0d0d0',
          }}
        >
          <img
            src={frameSrc(51)}
            alt="Bill Malto"
            draggable={false}
            style={{
              position: 'absolute',
              width: imgW,
              height: imgH,
              left: imgLeft,
              top: imgTop,
              userSelect: 'none',
            }}
          />
          <svg
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 2}
              fill="none"
              stroke="rgba(96,165,250,0.5)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={`${(progress / TOTAL_FRAMES) * Math.PI * (size - 4)} ${Math.PI * (size - 4)}`}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          </svg>
        </div>
      )}

      {/* Live canvas */}
      <canvas
        ref={canvasRef}
        width={800}
        height={800}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          display: ready ? 'block' : 'none',
          userSelect: 'none',
        }}
      />
    </div>
  );
}
