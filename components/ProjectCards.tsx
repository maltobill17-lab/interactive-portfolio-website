'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { PROJECTS, type Project } from '@/lib/projects';

// ─── Shared bot avatar dot ────────────────────────────────────────────────────
function BotDot() {
  return (
    <div
      className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden"
      style={{
        border:    '1px solid rgba(96,165,250,0.4)',
        boxShadow: '0 0 12px rgba(96,165,250,0.2)',
        background: 'var(--surface-2)',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/avatar-frames/frame-0001.webp"
        alt="Bill"
        draggable={false}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '41% 0%',
          display: 'block',
        }}
      />
    </div>
  );
}

// ─── Single project card ──────────────────────────────────────────────────────
function ProjectCard({ project, index, toolBadge }: { project: Project; index: number; toolBadge: string }) {
  const [activeImg, setActiveImg] = useState(0);
  const isMulti = project.images.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.09, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.22, ease: 'easeOut' } }}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background:  'var(--msg-bot-bg)',
        border:      '1px solid var(--msg-bot-border)',
        borderLeft:  '2px solid rgba(96,165,250,0.42)',
        cursor:      'default',
      }}
    >
      {/* ── Screenshot thumbnail ── */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: 130 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeImg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0"
          >
            <Image
              src={project.images[activeImg]}
              alt={project.title}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'top center' }}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-8 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.22))' }}
        />

        {/* Tool badge */}
        <div
          className="absolute top-2 right-2 text-[9px] font-semibold px-1.5 py-0.5 rounded"
          style={{
            background:  'rgba(10,10,10,0.62)',
            backdropFilter: 'blur(6px)',
            color:       'rgba(255,255,255,0.82)',
            border:      '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {toolBadge}
        </div>

        {/* Multi-image dot navigator */}
        {isMulti && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
            {project.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                aria-label={`View screenshot ${i + 1}`}
                className="rounded-full transition-all"
                style={{
                  width:      i === activeImg ? 14 : 5,
                  height:     5,
                  background: i === activeImg ? 'var(--accent)' : 'rgba(128,128,128,0.4)',
                  border:     'none',
                  padding:    0,
                  cursor:     'pointer',
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-col gap-1.5 p-3">
        <p
          className="text-xs font-semibold leading-snug"
          style={{ color: 'var(--text)' }}
        >
          {project.title}
        </p>

        <p
          className="text-[11px] leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
        >
          {project.description}
        </p>

        {/* Metric badges */}
        <div className="flex flex-wrap gap-1 pt-0.5">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="text-[9.5px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: 'var(--accent-dim)',
                color:      'var(--accent)',
                border:     '1px solid rgba(96,165,250,0.22)',
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Exported grid ────────────────────────────────────────────────────────────
export { BotDot };

interface ProjectCardsProps {
  projects?: Project[];
  toolBadge?: string;
}

export default function ProjectCards({ projects = PROJECTS, toolBadge = 'Zapier' }: ProjectCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} toolBadge={toolBadge} />
      ))}
    </div>
  );
}
