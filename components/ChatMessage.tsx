'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { Message } from 'ai';
import ProjectCards, { BotDot } from '@/components/ProjectCards';
import { PROJECTS, MAKE_PROJECTS, N8N_PROJECTS, GHL_PROJECTS } from '@/lib/projects';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ChatMessageProps {
  message:          Message;
  isLatest?:        boolean;
  isStreaming?:     boolean;
  onViewProjects?:  (platformId: string) => void;
}

// ─── Featured projects (one per platform) ─────────────────────────────────────

const FEATURED_PLATFORMS = [
  {
    id: 'zapier',
    name: 'Zapier',
    color: '#FF4A00',
    colorDim: 'rgba(255,74,0,0.08)',
    count: 6,
    project: PROJECTS[2],       // Lead Qualification Workflow
  },
  {
    id: 'make',
    name: 'Make.com',
    color: '#8200DC',
    colorDim: 'rgba(130,0,220,0.08)',
    count: 5,
    project: MAKE_PROJECTS[3],  // AI Customer Support Agent
  },
  {
    id: 'n8n',
    name: 'n8n',
    color: '#EA4B71',
    colorDim: 'rgba(234,75,113,0.08)',
    count: 10,
    project: N8N_PROJECTS[5],   // AI Voice Receptionist
  },
  {
    id: 'ghl',
    name: 'GoHighLevel',
    color: '#F9C31F',
    colorDim: 'rgba(249,195,31,0.08)',
    count: 5,
    project: GHL_PROJECTS[4],   // GHL Workflow Automation
  },
] as const;

function FeaturedProjects({ onViewProjects }: { onViewProjects?: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {FEATURED_PLATFORMS.map((platform) => (
        <motion.div
          key={platform.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl overflow-hidden"
          style={{
            background: 'var(--msg-bot-bg)',
            border: `1px solid var(--msg-bot-border)`,
            borderLeft: `2px solid ${platform.color}`,
          }}
        >
          {/* Platform header */}
          <div
            className="flex items-center justify-between px-3 py-2"
            style={{ background: platform.colorDim, borderBottom: '1px solid var(--msg-bot-border)' }}
          >
            <span className="text-[10px] font-bold tracking-[0.12em] uppercase" style={{ color: platform.color }}>
              {platform.name}
            </span>
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              {platform.count} projects
            </span>
          </div>

          {/* Project image */}
          {platform.project.images[0] && (
            <div
              className="relative w-full overflow-hidden flex-shrink-0"
              style={{ height: 110, background: '#0c1120' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={platform.project.images[0]}
                alt={platform.project.title}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  display: 'block',
                }}
              />
              {/* Bottom fade into card body */}
              <div
                className="absolute inset-x-0 bottom-0 h-8 pointer-events-none"
                style={{ background: 'linear-gradient(to bottom, transparent, var(--msg-bot-bg))' }}
              />
              {/* Subtle color tint overlay matching platform */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `${platform.color}0d` }}
              />
            </div>
          )}

          {/* Featured project info */}
          <div className="px-3 py-2.5">
            <p className="text-xs font-semibold leading-snug mb-1" style={{ color: 'var(--text)' }}>
              {platform.project.title}
            </p>
            <p
              className="text-[11px] leading-relaxed"
              style={{
                color: 'var(--text-muted)',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {platform.project.description}
            </p>
          </div>

          {/* View more button */}
          <button
            onClick={() => onViewProjects?.(platform.id)}
            className="w-full flex items-center justify-between px-3 py-2 text-[11px] font-medium"
            style={{
              color: platform.color,
              background: 'transparent',
              border: 'none',
              borderTop: '1px solid var(--msg-bot-border)',
              cursor: onViewProjects ? 'pointer' : 'default',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = platform.colorDim; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <span>View all {platform.count} {platform.name} projects</span>
            <span style={{ fontSize: 14, lineHeight: 1 }}>›</span>
          </button>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Minimal markdown parser ──────────────────────────────────────────────────

function parseMarkdown(text: string): string {
  return text
    // Strip gallery tokens if they somehow leak into a text segment
    .replace(/\[PROJECTS\]/g, '')
    .replace(/\[MAKE_PROJECTS\]/g, '')
    .replace(/\[N8N_PROJECTS\]/g, '')
    .replace(/\[GHL_PROJECTS\]/g, '')
    .replace(/\[FEATURED_PROJECTS\]/g, '')
    .replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,     '<em>$1</em>')
    .replace(/`([^`]+)`/g,     '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/(https?:\/\/[^\s<]+)/g,               '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm,  '<h2>$1</h2>')
    .replace(/^# (.+)$/gm,   '<h1>$1</h1>')
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g,   '<br/>');
}

// ─── Small text bubble (reused for before/after project grid) ─────────────────

function BotBubble({
  html,
  streaming,
}: {
  html: string;
  streaming?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = html;
  }, [html]);

  return (
    <div
      className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed"
      style={{
        background:  'var(--msg-bot-bg)',
        color:       'var(--text-body)',
        border:      '1px solid var(--msg-bot-border)',
        borderLeft:  '2px solid rgba(96,165,250,0.45)',
      }}
    >
      <div ref={ref} className="chat-prose" />
      {streaming && (
        <span
          className="inline-block w-0.5 h-3.5 ml-0.5 align-middle animate-cursor-blink"
          style={{ background: 'var(--accent)' }}
        />
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ChatMessage({ message, isStreaming = false, onViewProjects }: ChatMessageProps) {
  const isUser     = message.role === 'user';
  const contentRef = useRef<HTMLDivElement>(null);

  // Detect gallery tokens to embed card grids
  const hasProjects         = !isUser && message.content.includes('[PROJECTS]');
  const hasMakeProjects     = !isUser && message.content.includes('[MAKE_PROJECTS]');
  const hasN8nProjects      = !isUser && message.content.includes('[N8N_PROJECTS]');
  const hasGhlProjects      = !isUser && message.content.includes('[GHL_PROJECTS]');
  const hasFeaturedProjects = !isUser && message.content.includes('[FEATURED_PROJECTS]');
  const hasGallery          = hasProjects || hasMakeProjects || hasN8nProjects || hasGhlProjects || hasFeaturedProjects;

  // Normal (non-gallery) bot message: write via innerHTML for streaming compat
  useEffect(() => {
    if (isUser || hasGallery) return;
    if (contentRef.current) {
      contentRef.current.innerHTML = `<p>${parseMarkdown(message.content)}</p>`;
    }
  }, [message.content, isUser, hasGallery]);

  // ── User message ────────────────────────────────────────────────────────────
  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex w-full justify-end mb-3"
      >
        <div
          className="max-w-[78%] rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed"
          style={{
            background: 'var(--msg-user-bg)',
            color:      'var(--text)',
            border:     '1px solid var(--msg-user-border)',
          }}
        >
          <div
            ref={contentRef}
            className="chat-prose"
            dangerouslySetInnerHTML={{
              __html: message.content.replace(/\n/g, '<br/>'),
            }}
          />
        </div>
      </motion.div>
    );
  }

  // ── Reusable gallery layout ──────────────────────────────────────────────────
  function GalleryMessage({ token, grid }: { token: string; grid: React.ReactNode }) {
    const [textBefore, ...rest] = message.content.split(token);
    const textAfter = rest.join('').trim();
    const htmlBefore = textBefore.trim() ? `<p>${parseMarkdown(textBefore.trim())}</p>` : '';
    const htmlAfter  = textAfter         ? `<p>${parseMarkdown(textAfter)}</p>`          : '';

    return (
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col w-full mb-3 gap-2"
      >
        {htmlBefore && (
          <div className="flex gap-3 items-start">
            <BotDot />
            <BotBubble html={htmlBefore} />
          </div>
        )}
        <div className="pl-10">{grid}</div>
        {htmlAfter && (
          <div className="flex gap-3 items-start">
            <BotDot />
            <BotBubble html={htmlAfter} streaming={isStreaming} />
          </div>
        )}
        {isStreaming && !htmlAfter && (
          <div className="pl-10">
            <span
              className="inline-block w-0.5 h-3.5 align-middle animate-cursor-blink"
              style={{ background: 'var(--accent)' }}
            />
          </div>
        )}
      </motion.div>
    );
  }

  if (hasProjects)         return <GalleryMessage token="[PROJECTS]"          grid={<ProjectCards />} />;
  if (hasMakeProjects)     return <GalleryMessage token="[MAKE_PROJECTS]"     grid={<ProjectCards projects={MAKE_PROJECTS} toolBadge="Make.com" />} />;
  if (hasN8nProjects)      return <GalleryMessage token="[N8N_PROJECTS]"      grid={<ProjectCards projects={N8N_PROJECTS}  toolBadge="n8n" />} />;
  if (hasGhlProjects)      return <GalleryMessage token="[GHL_PROJECTS]"      grid={<ProjectCards projects={GHL_PROJECTS}  toolBadge="GoHighLevel" />} />;
  if (hasFeaturedProjects) return <GalleryMessage token="[FEATURED_PROJECTS]" grid={<FeaturedProjects onViewProjects={onViewProjects} />} />;

  // ── Normal bot message ───────────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="flex w-full justify-start mb-3"
    >
      <div className="max-w-[84%] flex gap-3 items-start">
        <BotDot />
        <div>
          <div
            className="rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed"
            style={{
              background:  'var(--msg-bot-bg)',
              color:       'var(--text-body)',
              border:      '1px solid var(--msg-bot-border)',
              borderLeft:  '2px solid rgba(96,165,250,0.45)',
            }}
          >
            <div ref={contentRef} className="chat-prose" />
            {isStreaming && (
              <span
                className="inline-block w-0.5 h-3.5 ml-0.5 align-middle animate-cursor-blink"
                style={{ background: 'var(--accent)' }}
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
