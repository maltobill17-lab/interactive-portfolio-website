'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BadgeCheck } from 'lucide-react';

// ── Data ──────────────────────────────────────────────────────────────────────
const CERTS = [
  {
    id: 'zapier',
    name: 'Zapier',
    image: '/certifications/certificate_zapier.png',
    color: '#FF4A00',
    colorDim: 'rgba(255,74,0,0.15)',
  },
  {
    id: 'make',
    name: 'Make.com',
    image: '/certifications/certificate_make.png',
    color: '#8200DC',
    colorDim: 'rgba(130,0,220,0.15)',
  },
  {
    id: 'n8n',
    name: 'n8n',
    image: '/certifications/certificate_n8n.png',
    color: '#EA4B71',
    colorDim: 'rgba(234,75,113,0.15)',
  },
  {
    id: 'ghl',
    name: 'GoHighLevel',
    image: '/certifications/certificate_ghl.png',
    color: '#F9C31F',
    colorDim: 'rgba(249,195,31,0.15)',
  },
  {
    id: 'prompt',
    name: 'Prompt Engineering',
    image: '/certifications/certificate_prompt_engineering.png',
    color: '#60a5fa',
    colorDim: 'rgba(96,165,250,0.15)',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    image: '/certifications/certificate_wordpress.png',
    color: '#3689C7',
    colorDim: 'rgba(54,137,199,0.15)',
  },
] as const;

type Cert = (typeof CERTS)[number];

// ── Stagger variants (mirrors ToolLogos) ──────────────────────────────────────
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.45 } },
};

const card = {
  hidden: { opacity: 0, y: 10, scale: 0.93 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Single cert card ──────────────────────────────────────────────────────────
function CertCard({ cert, onOpen }: { cert: Cert; onOpen: () => void }) {
  return (
    <motion.div
      variants={card}
      whileHover={{
        scale: 1.04,
        boxShadow: `0 6px 24px ${cert.colorDim}, 0 0 0 1px ${cert.color}44`,
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      whileTap={{ scale: 0.97 }}
      onClick={onOpen}
      className="relative rounded-xl overflow-hidden select-none"
      style={{
        aspectRatio: '4 / 3',
        border: `1px solid ${cert.color}28`,
        background: 'var(--tool-card-bg)',
        cursor: 'zoom-in',
      }}
    >
      {/* Certificate thumbnail */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cert.image}
        alt={cert.name}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
        }}
      />

      {/* Gradient overlay — makes name label legible */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(to top, ${cert.color}dd 0%, ${cert.color}55 38%, transparent 68%)`,
        }}
      />

      {/* Bottom label */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-2.5 py-2"
      >
        <p
          style={{
            color: '#fff',
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: '0.01em',
            textShadow: '0 1px 4px rgba(0,0,0,0.55)',
            lineHeight: 1.2,
          }}
        >
          {cert.name}
        </p>
        <BadgeCheck
          size={13}
          style={{ color: 'rgba(255,255,255,0.9)', flexShrink: 0 }}
        />
      </div>
    </motion.div>
  );
}

// ── Lightbox ──────────────────────────────────────────────────────────────────
function CertLightbox({ cert, onClose }: { cert: Cert; onClose: () => void }) {
  // Escape key
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="cert-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-[9993]"
        style={{
          background: 'rgba(0,0,0,0.92)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
        onClick={onClose}
      />

      {/* Certificate panel */}
      <motion.div
        key="cert-panel"
        initial={{ opacity: 0, scale: 0.93, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 8 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[9994] flex items-center justify-center p-6"
        style={{ pointerEvents: 'none' }}
      >
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            maxWidth: 'min(92vw, 820px)',
            boxShadow: `0 0 0 1.5px ${cert.color}55, 0 24px 60px rgba(0,0,0,0.7)`,
            pointerEvents: 'auto',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cert.image}
            alt={`${cert.name} certificate`}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />

          {/* Subtle top colour bar matching platform */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background: cert.color,
            }}
          />
        </div>
      </motion.div>

      {/* Close button */}
      <motion.button
        key="cert-close"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ delay: 0.05 }}
        onClick={onClose}
        aria-label="Close certificate"
        className="fixed top-4 right-4 z-[9995] flex items-center justify-center rounded-full"
        style={{
          width: 40,
          height: 40,
          background: 'rgba(255,255,255,0.10)',
          border: '1px solid rgba(255,255,255,0.18)',
          color: 'rgba(255,255,255,0.88)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          cursor: 'pointer',
          transition: 'background 0.18s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
      >
        <X size={18} />
      </motion.button>
    </>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function Certifications() {
  const [open, setOpen] = useState<Cert | null>(null);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Section label — same style as ToolLogos label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.38, duration: 0.4 }}
        className="text-[10px] font-semibold tracking-[0.16em] uppercase"
        style={{ color: 'var(--text-muted)' }}
      >
        Certifications
      </motion.p>

      {/* 3-column grid (2-col on mobile) */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full"
      >
        {CERTS.map((cert) => (
          <CertCard key={cert.id} cert={cert} onOpen={() => setOpen(cert)} />
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <CertLightbox cert={open} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
