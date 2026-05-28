'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useId } from 'react';

// ── Inline SVG: Zapier asterisk ───────────────────────────────────────────────
function ZapierIcon({ size = 26 }: { size?: number }) {
  const uid = useId();
  const maskId = `zm-${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden>
      <defs>
        <mask id={maskId}>
          <rect width="100" height="100" fill="white" />
          <rect x="37.5" y="37.5" width="25" height="25" rx="6" fill="black" />
        </mask>
      </defs>
      <g fill="#FF4A00" mask={`url(#${maskId})`}>
        <rect x="42.5" y="0" width="15" height="100" rx="4.5" />
        <rect x="42.5" y="0" width="15" height="100" rx="4.5" transform="rotate(45 50 50)" />
        <rect x="42.5" y="0" width="15" height="100" rx="4.5" transform="rotate(90 50 50)" />
        <rect x="42.5" y="0" width="15" height="100" rx="4.5" transform="rotate(135 50 50)" />
      </g>
    </svg>
  );
}

const TOOLS = [
  {
    id: 'zapier',
    label: 'Zapier',
    Icon: ZapierIcon,
    clickable: true,
    glowColor: 'rgba(255,74,0,0.45)',
    borderColor: 'rgba(255,74,0,0.18)',
    hoverBorder: 'rgba(255,74,0,0.45)',
  },
  {
    id: 'make',
    label: 'Make',
    src: '/tool-logos/make.avif',
    w: 26, h: 26,
    clickable: true,
    glowColor: 'rgba(130,0,220,0.45)',
    borderColor: 'rgba(130,0,220,0.18)',
    hoverBorder: 'rgba(130,0,220,0.45)',
  },
  {
    id: 'n8n',
    label: 'n8n',
    src: '/tool-logos/n8n.png',
    w: 26, h: 26,
    clickable: true,
    glowColor: 'rgba(234,75,113,0.45)',
    borderColor: 'rgba(234,75,113,0.18)',
    hoverBorder: 'rgba(234,75,113,0.45)',
  },
  {
    id: 'ghl',
    label: 'HighLevel',
    src: '/tool-logos/gohighlevel.png',
    w: 26, h: 26,
    clickable: true,
    glowColor: 'rgba(249,195,31,0.45)',
    borderColor: 'rgba(249,195,31,0.18)',
    hoverBorder: 'rgba(249,195,31,0.45)',
  },
] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 12, scale: 0.93 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

interface ToolLogosProps {
  onViewProjects?: (toolId: string) => void;
}

export default function ToolLogos({ onViewProjects }: ToolLogosProps) {
  return (
    <div className="flex flex-col items-center gap-4 w-full">

      {/* Section label with decorative lines */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="flex items-center gap-3 w-full max-w-2xl px-2"
      >
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--border))' }} />
        <p
          className="text-[9.5px] font-bold tracking-[0.18em] uppercase whitespace-nowrap"
          style={{ color: 'var(--text-muted)' }}
        >
          · Trusted Tools &amp; Platforms I Work With ·
        </p>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, var(--border))' }} />
      </motion.div>

      {/* Tool cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-wrap items-center justify-center gap-2.5 w-full"
      >
        {TOOLS.map((tool) => {
          const isClickable = 'clickable' in tool && tool.clickable && !!onViewProjects;
          return (
            <motion.div
              key={tool.id}
              variants={item}
              whileHover={{
                scale: 1.05,
                y: -2,
                boxShadow: `0 8px 32px ${tool.glowColor}, 0 0 0 1px ${tool.hoverBorder}`,
              }}
              whileTap={{ scale: 0.97 }}
              onClick={isClickable ? () => onViewProjects!(tool.id) : undefined}
              className="flex items-center gap-2.5 rounded-2xl select-none"
              style={{
                padding: '10px 18px',
                background: 'rgba(255,255,255,0.04)',
                border: `1px solid ${tool.borderColor}`,
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                cursor: isClickable ? 'pointer' : 'default',
                transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                minWidth: 130,
              }}
            >
              {/* Icon */}
              {'Icon' in tool
                ? <tool.Icon size={26} />
                : (
                  <Image
                    src={(tool as { src: string }).src}
                    alt={tool.label}
                    width={(tool as { w: number }).w}
                    height={(tool as { h: number }).h}
                    draggable={false}
                    unoptimized
                    style={{ display: 'block', flexShrink: 0 }}
                  />
                )
              }

              {/* Label + view arrow */}
              <div className="flex flex-col min-w-0">
                <span
                  className="text-[12px] font-semibold tracking-tight leading-none"
                  style={{ color: 'var(--text)' }}
                >
                  {tool.label}
                </span>
                {isClickable && (
                  <span
                    className="text-[10px] mt-0.5 leading-none"
                    style={{ color: 'var(--text-muted)', letterSpacing: '0.01em' }}
                  >
                    View →
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
