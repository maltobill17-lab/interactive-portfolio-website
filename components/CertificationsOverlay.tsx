'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// ── Data ──────────────────────────────────────────────────────────────────────
const CERTS = [
  {
    id: 'zapier',
    name: 'Zapier Automation',
    image: '/certifications/certificate_zapier.png',
    color: '#FF4A00',
    colorDim: 'rgba(255,74,0,0.12)',
    description:
      'Build powerful multi-step workflows connecting 6,000+ apps with advanced triggers, filters, paths, and AI-powered automation.',
    tags: ['Multi-step Zaps', 'Webhooks', 'AI Integration', 'Data Formatting'],
  },
  {
    id: 'make',
    name: 'Make.com',
    image: '/certifications/certificate_make.png',
    color: '#8200DC',
    colorDim: 'rgba(130,0,220,0.12)',
    description:
      'Create visually intuitive scenarios with complex logic, error handling, and HTTP requests for enterprise-grade automation.',
    tags: ['Scenario Building', 'Error Handling', 'API Connections', 'Data Routing'],
  },
  {
    id: 'n8n',
    name: 'n8n AI Automation',
    image: '/certifications/certificate_n8n.png',
    color: '#EA4B71',
    colorDim: 'rgba(234,75,113,0.12)',
    description:
      'Design self-hosted AI workflows with custom nodes, API integrations, and intelligent agents for maximum flexibility.',
    tags: ['AI Agents', 'Custom Workflows', 'Self-Hosted Solutions', 'API Integration'],
  },
  {
    id: 'ghl',
    name: 'GoHighLevel CRM',
    image: '/certifications/certificate_ghl.png',
    color: '#F9C31F',
    colorDim: 'rgba(249,195,31,0.12)',
    description:
      'Master end-to-end CRM automation including pipelines, funnels, email marketing, and advanced workflow triggers.',
    tags: ['Pipeline Management', 'Sales Funnels', 'Email Marketing', 'Workflow Automation'],
  },
  {
    id: 'prompt',
    name: 'Prompt Engineering',
    image: '/certifications/certificate_prompt_engineering.png',
    color: '#60a5fa',
    colorDim: 'rgba(96,165,250,0.12)',
    description:
      'Craft optimized prompts for AI models to deliver precise, consistent outputs across complex automation workflows.',
    tags: ['AI Optimization', 'Prompt Design', 'Template Libraries', 'Workflow Integration'],
  },
  {
    id: 'wordpress',
    name: 'WordPress Development',
    image: '/certifications/certificate_wordpress.png',
    color: '#3689C7',
    colorDim: 'rgba(54,137,199,0.12)',
    description:
      'Build and maintain professional WordPress sites with Elementor, custom hosting setup, and seamless integrations.',
    tags: ['Web Building', 'Elementor', 'Site Maintenance', 'Hosting Setup'],
  },
] as const;

type Cert = (typeof CERTS)[number];

// ── Card ──────────────────────────────────────────────────────────────────────
function CertCard({
  cert,
  index,
  onView,
}: {
  cert: Cert;
  index: number;
  onView: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, boxShadow: `0 12px 36px ${cert.colorDim}, 0 0 0 1px ${cert.color}44` }}
      className="flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: 'var(--surface-2)',
        border: `1px solid ${cert.color}1e`,
        transition: 'box-shadow 0.22s',
      }}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ aspectRatio: '4 / 3', cursor: 'zoom-in' }}
        onClick={onView}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cert.image}
          alt={cert.name}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            display: 'block',
          }}
        />
        {/* gradient overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(to top, ${cert.color}bb 0%, ${cert.color}33 42%, transparent 68%)`,
          }}
        />
        {/* zoom hint badge */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            padding: '3px 7px',
            borderRadius: 6,
            background: 'rgba(0,0,0,0.42)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.07em',
            color: 'rgba(255,255,255,0.72)',
            lineHeight: 1,
          }}
        >
          VIEW CERT
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <p className="text-sm font-bold tracking-tight leading-snug" style={{ color: cert.color }}>
          {cert.name}
        </p>
        <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--text-muted)' }}>
          {cert.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {cert.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold rounded-full px-2 py-0.5"
              style={{
                background: cert.colorDim,
                border: `1px solid ${cert.color}30`,
                color: cert.color,
                letterSpacing: '0.02em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ── Lightbox ──────────────────────────────────────────────────────────────────
function CertLightbox({
  certs,
  initialIndex,
  onClose,
}: {
  certs: typeof CERTS;
  initialIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(initialIndex);
  const cert = certs[idx];

  const prev = useCallback(() => setIdx((i) => (i - 1 + certs.length) % certs.length), [certs.length]);
  const next = useCallback(() => setIdx((i) => (i + 1) % certs.length), [certs.length]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     onClose();
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [onClose, prev, next]);

  const navBtn = {
    width: 40, height: 40,
    background: 'rgba(255,255,255,0.10)',
    border: '1px solid rgba(255,255,255,0.18)',
    color: 'rgba(255,255,255,0.88)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    cursor: 'pointer',
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="clb-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[9993]"
        style={{ background: 'rgba(0,0,0,0.93)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}
        onClick={onClose}
      />

      {/* Image panel */}
      <motion.div
        key="clb-panel"
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 8 }}
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[9994] flex items-center justify-center p-10"
        style={{ pointerEvents: 'none' }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block rounded-2xl overflow-hidden"
            style={{
              maxWidth: 'min(88vw, 820px)',
              boxShadow: `0 0 0 1.5px ${cert.color}55, 0 24px 60px rgba(0,0,0,0.7)`,
              pointerEvents: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cert.image}
              alt={cert.name}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: cert.color }} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Close */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ delay: 0.05 }}
        onClick={onClose}
        aria-label="Close"
        className="fixed top-4 right-4 z-[9995] flex items-center justify-center rounded-full"
        style={navBtn}
      >
        <X size={18} />
      </motion.button>

      {/* Arrows */}
      <motion.button
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0 }}
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous certificate"
        className="fixed left-4 top-1/2 -translate-y-1/2 z-[9995] flex items-center justify-center rounded-full"
        style={navBtn}
      >
        <ChevronLeft size={18} />
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0 }}
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next certificate"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-[9995] flex items-center justify-center rounded-full"
        style={navBtn}
      >
        <ChevronRight size={18} />
      </motion.button>

      {/* Dot nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9995] flex items-center gap-2">
        {certs.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setIdx(i); }}
            style={{
              width: i === idx ? 18 : 6,
              height: 6,
              borderRadius: 3,
              background: i === idx ? cert.color : 'rgba(255,255,255,0.25)',
              border: 'none',
              cursor: 'pointer',
              transition: 'width 0.22s, background 0.22s',
              padding: 0,
            }}
          />
        ))}
      </div>
    </>
  );
}

// ── Overlay ───────────────────────────────────────────────────────────────────
interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CertificationsOverlay({ isOpen, onClose }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  // ESC: lightbox first, then overlay
  useEffect(() => {
    if (!isOpen) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightbox !== null) setLightbox(null);
        else onClose();
      }
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [isOpen, lightbox, onClose]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop — z-[9991] sits above NavHeader (z-[9990]) */}
          <motion.div
            key="co-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9991]"
            style={{
              background: 'rgba(0,0,0,0.72)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="co-panel"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9992] flex items-center justify-center p-4 sm:p-6"
            style={{ pointerEvents: 'none' }}
          >
            <div
              className="relative flex flex-col rounded-3xl w-full"
              style={{
                maxWidth: 860,
                maxHeight: '90vh',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: '0 32px 80px rgba(0,0,0,0.55)',
                pointerEvents: 'auto',
                overflow: 'hidden',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                className="flex-shrink-0 flex items-center justify-between px-6 py-4"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <div>
                  <h2
                    className="text-sm font-bold tracking-tight"
                    style={{ color: 'var(--text)' }}
                  >
                    Certifications
                  </h2>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    Professional certifications validating automation expertise
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="flex-shrink-0 flex items-center justify-center rounded-full"
                  style={{
                    width: 30, height: 30,
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  <X size={14} />
                </button>
              </div>

              {/* Scrollable grid */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {CERTS.map((cert, i) => (
                    <CertCard
                      key={cert.id}
                      cert={cert}
                      index={i}
                      onView={() => setLightbox(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Lightbox */}
          <AnimatePresence>
            {lightbox !== null && (
              <CertLightbox
                certs={CERTS}
                initialIndex={lightbox}
                onClose={() => setLightbox(null)}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
