'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ArrowLeft, ChevronRight, ChevronLeft } from 'lucide-react';
import type { Project } from '@/lib/projects';

interface Platform {
  id: string;
  name: string;
  projects: Project[];
  color: string;
  colorDim: string;
}

interface ProjectsOverlayProps {
  isOpen: boolean;
  platform: Platform | null;
  onClose: () => void;
}

// ── Protected image ───────────────────────────────────────────────────────────
// Renders inside a container that already has `position: relative` + defined size.
// Adds a transparent overlay (blocks right-click / drag) and a subtle watermark.
function ProtectedImage({
  src,
  alt,
  sizes,
  priority,
  objectFit = 'cover',
  objectPosition = 'top center',
  onImageClick,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  onImageClick?: () => void;
}) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        style={{ objectFit, objectPosition }}
        priority={priority}
        draggable={false}
      />
      {/* Transparent protection layer: absorbs right-click and drag; triggers lightbox on click */}
      <div
        className="absolute inset-0 z-[1] select-none"
        style={{ cursor: onImageClick ? 'zoom-in' : 'default' }}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        onClick={
          onImageClick
            ? (e) => { e.stopPropagation(); onImageClick(); }
            : undefined
        }
      />
      {/* Watermark */}
      <div
        className="absolute bottom-2 right-2.5 z-[2] pointer-events-none select-none"
        style={{
          fontSize: 9,
          fontWeight: 600,
          letterSpacing: '0.07em',
          color: 'rgba(255,255,255,0.38)',
          textShadow: '0 1px 3px rgba(0,0,0,0.75)',
          lineHeight: 1,
        }}
      >
        automatewithbill.dev
      </div>
    </>
  );
}

// ── Dot navigator ─────────────────────────────────────────────────────────────
function DotNav({
  count,
  active,
  onSelect,
  accentColor,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
  accentColor: string;
}) {
  if (count <= 1) return null;
  return (
    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={(e) => { e.stopPropagation(); onSelect(i); }}
          aria-label={`View screenshot ${i + 1}`}
          style={{
            width: i === active ? 14 : 5,
            height: 5,
            background: i === active ? accentColor : 'rgba(255,255,255,0.5)',
            border: 'none',
            borderRadius: 9999,
            padding: 0,
            cursor: 'pointer',
            transition: 'width 0.18s ease, background 0.18s ease',
          }}
        />
      ))}
    </div>
  );
}

// ── Full-screen lightbox ──────────────────────────────────────────────────────
// Uses a natural-sized <img> so the wrapper div hugs the image exactly.
// This guarantees the watermark is always positioned within the image content,
// regardless of aspect ratio — avoiding the letterbox-placement bug.
function LightboxModal({
  images,
  initialIndex,
  accentColor,
  onClose,
}: {
  images: string[];
  initialIndex: number;
  accentColor: string;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(initialIndex);
  const hasMultiple = images.length > 1;

  const prev = useCallback(
    () => setIdx((i) => (i - 1 + images.length) % images.length),
    [images.length],
  );
  const next = useCallback(
    () => setIdx((i) => (i + 1) % images.length),
    [images.length],
  );

  // Arrow key navigation (Escape is handled by the parent overlay)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [prev, next]);

  const glassBtn = {
    background: 'rgba(255,255,255,0.10)',
    border: '1px solid rgba(255,255,255,0.18)',
    color: 'rgba(255,255,255,0.88)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    cursor: 'pointer',
    transition: 'background 0.18s',
  } as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[9993] flex flex-col items-center justify-center"
      style={{
        background: 'rgba(0,0,0,0.93)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Close lightbox"
        className="absolute top-4 right-4 z-[9995] flex items-center justify-center rounded-full"
        style={{ ...glassBtn, width: 40, height: 40 }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
      >
        <X size={18} />
      </button>

      {/*
        Image area: px-16 reserves space for the arrow buttons.
        The inner AnimatePresence renders an inline-block wrapper that
        hugs the <img> exactly — no letterbox gap around it.
      */}
      <div
        className="flex items-center justify-center w-full px-16"
        style={{ maxHeight: '80vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block rounded-xl overflow-hidden"
          >
            {/* Natural-size image — no objectFit letterboxing */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[idx]}
              alt={`Screenshot ${idx + 1}`}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              style={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: '75vh',
                width: 'auto',
                height: 'auto',
                borderRadius: '12px',
              }}
            />
            {/* Protection overlay — sits on top of the image, same bounds */}
            <div
              className="absolute inset-0 z-[1] select-none"
              style={{ cursor: 'default', borderRadius: '12px' }}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
            {/* Watermark — always within image content because wrapper = image size */}
            <div
              className="absolute bottom-2.5 right-3 z-[2] pointer-events-none select-none"
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.07em',
                color: 'rgba(255,255,255,0.45)',
                textShadow: '0 1px 3px rgba(0,0,0,0.8)',
                lineHeight: 1,
              }}
            >
              automatewithbill.dev
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev arrow */}
      {hasMultiple && (
        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.06 }}
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous image"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-[9995] flex items-center justify-center rounded-full"
          style={{ ...glassBtn, width: 44, height: 44 }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
        >
          <ChevronLeft size={20} />
        </motion.button>
      )}

      {/* Next arrow */}
      {hasMultiple && (
        <motion.button
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.06 }}
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next image"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-[9995] flex items-center justify-center rounded-full"
          style={{ ...glassBtn, width: 44, height: 44 }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
        >
          <ChevronRight size={20} />
        </motion.button>
      )}

      {/* Dot nav + counter */}
      {hasMultiple && (
        <div
          className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-2 z-[9995]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setIdx(i); }}
                aria-label={`View screenshot ${i + 1}`}
                style={{
                  width: i === idx ? 16 : 5,
                  height: 5,
                  background: i === idx ? accentColor : 'rgba(255,255,255,0.4)',
                  border: 'none',
                  borderRadius: 9999,
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'width 0.18s ease, background 0.18s ease',
                }}
              />
            ))}
          </div>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
            {idx + 1} / {images.length}
          </span>
        </div>
      )}
    </motion.div>
  );
}

// ── Single grid card ──────────────────────────────────────────────────────────
function GridCard({
  project,
  platform,
  onClick,
  openLightbox,
}: {
  project: Project;
  platform: Platform;
  index: number;
  onClick: () => void;
  openLightbox: (images: string[], index: number) => void;
}) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{
        y: -2,
        boxShadow: `0 8px 24px ${platform.colorDim}, 0 2px 8px ${platform.colorDim}`,
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      onClick={onClick}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'var(--msg-bot-bg)',
        border: '1px solid var(--msg-bot-border)',
        borderLeft: `2px solid ${platform.color}40`,
        cursor: 'pointer',
      }}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: 120 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeImg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0"
          >
            <ProtectedImage
              src={project.images[activeImg]}
              alt={project.title}
              sizes="(max-width: 640px) 100vw, 50vw"
              onImageClick={() => openLightbox(project.images, activeImg)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom fade — sits above protection overlay (z-1) and watermark (z-2) */}
        <div
          className="absolute inset-x-0 bottom-0 h-8 pointer-events-none z-[3]"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.22))' }}
        />

        <DotNav
          count={project.images.length}
          active={activeImg}
          onSelect={(i) => setActiveImg(i)}
          accentColor={platform.color}
        />
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-1.5 p-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-semibold leading-snug flex-1" style={{ color: 'var(--text)' }}>
            {project.title}
          </p>
          <ChevronRight size={13} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 1 }} />
        </div>

        <p className="text-[11px] leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1 pt-0.5">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="text-[9.5px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: 'var(--accent-dim)',
                color: 'var(--accent)',
                border: '1px solid rgba(96,165,250,0.22)',
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        <p className="text-[10px] font-medium mt-auto pt-1.5" style={{ color: platform.color }}>
          View details
        </p>
      </div>
    </motion.div>
  );
}

// ── Detail view ───────────────────────────────────────────────────────────────
function DetailView({
  project,
  platform,
  openLightbox,
}: {
  project: Project;
  platform: Platform;
  openLightbox: (images: string[], index: number) => void;
}) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >

      {/* Hero gradient strip */}
      <div
        className="rounded-2xl p-5 mb-5"
        style={{
          background: `linear-gradient(135deg, ${platform.color}22 0%, ${platform.color}08 100%)`,
          border: `1px solid ${platform.color}30`,
        }}
      >
        <h2
          className="text-2xl font-bold tracking-tight leading-tight mb-2"
          style={{ color: platform.color }}
        >
          {project.title}
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {project.description}
        </p>
      </div>

      {/* Image carousel — click to open lightbox */}
      {project.images.length > 0 && (
        <div className="relative rounded-2xl overflow-hidden mb-5 flex-shrink-0" style={{ height: 220 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeImg}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0"
            >
              <ProtectedImage
                src={project.images[activeImg]}
                alt={`${project.title} screenshot ${activeImg + 1}`}
                sizes="(max-width: 672px) 100vw, 640px"
                priority
                onImageClick={() => openLightbox(project.images, activeImg)}
              />
            </motion.div>
          </AnimatePresence>

          <DotNav
            count={project.images.length}
            active={activeImg}
            onSelect={setActiveImg}
            accentColor={platform.color}
          />
        </div>
      )}

      {/* Tools + Categories */}
      {((project.tools && project.tools.length > 0) ||
        (project.categories && project.categories.length > 0)) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {project.tools && project.tools.length > 0 && (
            <div
              className="rounded-xl p-3"
              style={{ background: 'var(--msg-bot-bg)', border: '1px solid var(--msg-bot-border)' }}
            >
              <p
                className="text-[9px] font-semibold tracking-[0.14em] uppercase mb-2"
                style={{ color: 'var(--text-muted)' }}
              >
                Tools Used
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: platform.colorDim,
                      color: platform.color,
                      border: `1px solid ${platform.color}30`,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.categories && project.categories.length > 0 && (
            <div
              className="rounded-xl p-3"
              style={{ background: 'var(--msg-bot-bg)', border: '1px solid var(--msg-bot-border)' }}
            >
              <p
                className="text-[9px] font-semibold tracking-[0.14em] uppercase mb-2"
                style={{ color: 'var(--text-muted)' }}
              >
                Categories
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: 'var(--accent-dim)',
                      color: 'var(--accent)',
                      border: '1px solid rgba(96,165,250,0.22)',
                    }}
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Challenge / Solution / Results */}
      <div className="flex flex-col gap-3 mb-6">
        {project.challenge && (
          <div
            className="rounded-xl p-4"
            style={{
              background: 'var(--msg-bot-bg)',
              border: '1px solid var(--msg-bot-border)',
              borderLeft: `2px solid ${platform.color}60`,
            }}
          >
            <p
              className="text-[9px] font-semibold tracking-[0.14em] uppercase mb-1.5"
              style={{ color: platform.color }}
            >
              Challenge
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-body, var(--text-muted))' }}>
              {project.challenge}
            </p>
          </div>
        )}

        {project.solution && (
          <div
            className="rounded-xl p-4"
            style={{
              background: 'var(--msg-bot-bg)',
              border: '1px solid var(--msg-bot-border)',
              borderLeft: '2px solid rgba(96,165,250,0.6)',
            }}
          >
            <p
              className="text-[9px] font-semibold tracking-[0.14em] uppercase mb-1.5"
              style={{ color: 'var(--accent)' }}
            >
              Solution
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-body, var(--text-muted))' }}>
              {project.solution}
            </p>
          </div>
        )}

        {project.results && (
          <div
            className="rounded-xl p-4"
            style={{
              background: 'var(--msg-bot-bg)',
              border: '1px solid var(--msg-bot-border)',
              borderLeft: '2px solid rgba(34,197,94,0.6)',
            }}
          >
            <p
              className="text-[9px] font-semibold tracking-[0.14em] uppercase mb-1.5"
              style={{ color: '#22c55e' }}
            >
              Results
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-body, var(--text-muted))' }}>
              {project.results}
            </p>
          </div>
        )}
      </div>

      {/* Tagline */}
      {project.tagline && (
        <p className="text-sm italic text-center pb-2" style={{ color: platform.color }}>
          &ldquo;{project.tagline}&rdquo;
        </p>
      )}
    </motion.div>
  );
}

// ── Main overlay ──────────────────────────────────────────────────────────────
export default function ProjectsOverlay({ isOpen, platform, onClose }: ProjectsOverlayProps) {
  const [view, setView] = useState<'grid' | 'detail'>('grid');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  // Reset state when overlay opens or platform changes
  useEffect(() => {
    if (isOpen) {
      setView('grid');
      setActiveProject(null);
      setLightbox(null);
    }
  }, [isOpen, platform]);

  // Escape: close lightbox first, then overlay (arrow keys handled inside LightboxModal)
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null);
        else onClose();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, lightbox, onClose]);

  const openDetail = useCallback((project: Project) => {
    setActiveProject(project);
    setView('detail');
  }, []);

  const backToGrid = useCallback(() => {
    setView('grid');
    setActiveProject(null);
  }, []);

  const openLightbox = useCallback((images: string[], index: number) => {
    setLightbox({ images, index });
  }, []);

  const gridVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && platform && (
        <>
          {/* Backdrop */}
          <motion.div
            key="overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9991]"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />

          {/* Panel — flex-col: pinned header + scrollable body */}
          <motion.div
            key="overlay-panel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9992] flex flex-col"
            style={{ background: 'var(--bg)' }}
          >
            {/* ── Pinned header — never scrolls away ── */}
            <div
              className="flex-shrink-0 flex items-center justify-between max-w-2xl w-full mx-auto px-4 py-4"
              style={{
                paddingTop: 80,
                borderBottom: '1px solid var(--border)',
                background: 'var(--bg)',
              }}
            >
              {/* Left: platform info (grid) or back button (detail) */}
              <AnimatePresence mode="wait" initial={false}>
                {view === 'grid' ? (
                  <motion.div
                    key="hdr-grid"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="text-xl font-bold tracking-tight leading-tight" style={{ color: platform.color }}>
                      {platform.name}
                    </h2>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {platform.projects.length} project{platform.projects.length !== 1 ? 's' : ''}
                    </p>
                  </motion.div>
                ) : (
                  <motion.button
                    key="hdr-back"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    onClick={backToGrid}
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg"
                    style={{
                      background: 'var(--btn-idle-bg)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'color 0.18s, border-color 0.18s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = platform.color;
                      e.currentTarget.style.borderColor = `${platform.color}55`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-muted)';
                      e.currentTarget.style.borderColor = 'var(--border)';
                    }}
                  >
                    <ArrowLeft size={13} strokeWidth={2.2} />
                    Back to Projects
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Right: close button — always visible */}
              <button
                onClick={onClose}
                aria-label="Close overlay"
                className="flex items-center justify-center rounded-full flex-shrink-0"
                style={{
                  width: 36,
                  height: 36,
                  background: 'var(--surface)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'color 0.18s, background 0.18s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--text)';
                  e.currentTarget.style.background = 'var(--surface-2, rgba(255,255,255,0.06))';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.background = 'var(--surface)';
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* ── Scrollable body ── */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-2xl mx-auto px-4 py-5 pb-10">
                <AnimatePresence mode="wait">
                  {view === 'grid' ? (
                    <motion.div
                      key="grid-view"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.div
                        variants={gridVariants}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        {platform.projects.map((project, index) => (
                          <GridCard
                            key={project.id}
                            project={project}
                            platform={platform}
                            index={index}
                            onClick={() => openDetail(project)}
                            openLightbox={openLightbox}
                          />
                        ))}
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="detail-view"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeProject && (
                        <DetailView
                          project={activeProject}
                          platform={platform}
                          openLightbox={openLightbox}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Lightbox — z-[60], above the overlay panel (z-50) */}
          <AnimatePresence>
            {lightbox && (
              <LightboxModal
                key="lightbox"
                images={lightbox.images}
                initialIndex={lightbox.index}
                accentColor={platform.color}
                onClose={() => setLightbox(null)}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
