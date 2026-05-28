'use client';

import { useChat } from 'ai/react';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, Phone, Mail, BadgeCheck } from 'lucide-react';
import Avatar, { type AvatarState } from '@/components/Avatar';
import ChatMessage from '@/components/ChatMessage';
import SuggestionChips from '@/components/SuggestionChips';
import ToolLogos from '@/components/ToolLogos';
import ProjectsOverlay from '@/components/ProjectsOverlay';
import CertificationsOverlay from '@/components/CertificationsOverlay';
import { PROJECTS, MAKE_PROJECTS, N8N_PROJECTS, GHL_PROJECTS } from '@/lib/projects';

const PLATFORMS = {
  zapier: { id: 'zapier', name: 'Zapier',      projects: PROJECTS,      color: '#FF4A00', colorDim: 'rgba(255,74,0,0.12)' },
  make:   { id: 'make',   name: 'Make.com',    projects: MAKE_PROJECTS, color: '#8200DC', colorDim: 'rgba(130,0,220,0.12)' },
  n8n:    { id: 'n8n',    name: 'n8n',         projects: N8N_PROJECTS,  color: '#EA4B71', colorDim: 'rgba(234,75,113,0.12)' },
  ghl:    { id: 'ghl',    name: 'GoHighLevel',  projects: GHL_PROJECTS,  color: '#F9C31F', colorDim: 'rgba(249,195,31,0.12)' },
} as const;

export default function Home() {
  const { messages, setMessages, input, handleInputChange, handleSubmit, isLoading, append, error } = useChat({
    api: '/api/chat',
  });

  const scrollRef  = useRef<HTMLDivElement>(null);
  const inputRef   = useRef<HTMLTextAreaElement>(null);
  const heroInputRef = useRef<HTMLTextAreaElement>(null);

  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const hasMessages = messages.length > 0;
  const [overlay,    setOverlay]    = useState<{ open: boolean; platformId: string | null }>({ open: false, platformId: null });
  const [certsOpen,  setCertsOpen]  = useState(false);

  // Avatar state machine
  useEffect(() => {
    if (isLoading) {
      setAvatarState('thinking');
    } else if (messages.length > 0 && messages[messages.length - 1]?.role === 'assistant') {
      setAvatarState('happy');
      const t = setTimeout(() => setAvatarState('idle'), 2800);
      return () => clearTimeout(t);
    }
  }, [isLoading, messages]);

  // Auto-scroll chat
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  // Auto-open certifications when AI mentions them
  useEffect(() => {
    const last = messages[messages.length - 1];
    if (last?.role === 'assistant' && /certif/i.test(last.content)) setCertsOpen(true);
  }, [messages]);

  const handleChipSelect = useCallback(
    (text: string) => {
      if (text === 'Show me your projects') {
        // Inject a pre-built response so layout is deterministic
        setMessages((prev) => [
          ...prev,
          {
            id:      `u-${Date.now()}`,
            role:    'user',
            content: text,
          },
          {
            id:      `a-${Date.now() + 1}`,
            role:    'assistant',
            content:
              "Here's a snapshot of my work across all four platforms! 🚀\n\n[FEATURED_PROJECTS]\n\nClick **View all** under any platform to browse the full project gallery. Which one catches your eye? 😄",
          },
        ]);
      } else {
        append({ role: 'user', content: text });
      }
    },
    [append, setMessages]
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    handleInputChange(e);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 140) + 'px';
  };

  const active = !!(input.trim() && !isLoading);

  // ── Shared send button ───────────────────────────────────────────────────────
  const SendButton = ({ size = 38 }: { size?: number }) => (
    <motion.button
      type="submit"
      disabled={!active}
      whileHover={active ? { scale: 1.1 } : {}}
      whileTap={active ? { scale: 0.92 } : {}}
      className="flex-shrink-0 flex items-center justify-center rounded-full"
      style={{
        width: size, height: size,
        background: active
          ? 'linear-gradient(135deg, #6366f1, #3b82f6)'
          : 'rgba(255,255,255,0.06)',
        color:      active ? '#fff' : 'rgba(255,255,255,0.2)',
        cursor:     active ? 'pointer' : 'not-allowed',
        boxShadow:  active ? '0 0 20px rgba(99,102,241,0.5)' : 'none',
        border:     'none',
        transition: 'all 0.2s',
        flexShrink: 0,
      }}
    >
      <Send size={size === 38 ? 16 : 14} strokeWidth={2} />
    </motion.button>
  );

  return (
    <div className="flex flex-col min-h-[100dvh] w-full relative" style={{ background: 'var(--bg)', zIndex: 1 }}>

      {/* Error banner */}
      {error && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[100] max-w-md w-full px-4">
          <div className="rounded-xl px-4 py-2.5 text-xs"
            style={{ background: 'rgba(255,60,60,0.08)', border: '1px solid rgba(255,60,60,0.2)', color: '#f87171' }}>
            {error.message || 'Something went wrong. Please try again.'}
          </div>
        </div>
      )}

      {/* ── Hero (animates out when chat starts) ── */}
      <AnimatePresence>
        {!hasMessages && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center w-full px-4"
            style={{ paddingTop: 80, paddingBottom: 120 }}
          >
            {/* Avatar */}
            <motion.div
              className="relative mt-6"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <Avatar state={avatarState} size={140} />
              <div
                style={{
                  position: 'absolute',
                  bottom: 14,
                  right: 14,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#4ade80',
                  border: '2.5px solid var(--bg)',
                  zIndex: 2,
                }}
              />
            </motion.div>

            {/* Heading block */}
            <motion.div
              className="text-center mt-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.45 }}
            >
              <h1
                className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight"
                style={{ color: 'var(--text)' }}
              >
                Hey, I&apos;m{' '}
                <span style={{
                  background: 'linear-gradient(135deg, #60a5fa 0%, #818cf8 55%, #a78bfa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Bill
                </span>
              </h1>

              <p
                className="mt-3"
                style={{ fontSize: 11, fontWeight: 600, color: 'rgba(96,165,250,0.75)', letterSpacing: '0.1em', textTransform: 'uppercase' }}
              >
                AI Automation Specialist &nbsp;·&nbsp; Pasig City, PH
              </p>

              <p className="text-sm mt-3 leading-relaxed max-w-[300px] mx-auto" style={{ color: 'var(--text-muted)' }}>
                I design AI-powered workflows that help businesses save time, reduce costs, and scale operations.
              </p>
            </motion.div>

            {/* ── Chat input — HERO PROMINENT STYLE ── */}
            <motion.div
              className="w-full mt-8"
              style={{ maxWidth: 560 }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.45 }}
            >
              <p
                className="text-center mb-3"
                style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.55 }}
              >
                Ask my AI anything
              </p>

              {/* Gradient border wrapper */}
              <div style={{
                padding: '1.5px',
                borderRadius: 22,
                background: 'linear-gradient(135deg, rgba(99,102,241,0.75), rgba(139,92,246,0.55), rgba(59,130,246,0.5))',
                boxShadow: '0 0 60px rgba(99,102,241,0.18), 0 0 120px rgba(99,102,241,0.07)',
              }}>
                <form
                  onSubmit={handleSubmit}
                  className="flex items-end gap-2 rounded-[20.5px]"
                  style={{
                    background: 'var(--form-bg)',
                    padding: '6px 6px 6px 20px',
                  }}
                >
                  <textarea
                    ref={heroInputRef}
                    value={input}
                    onChange={handleTextareaChange}
                    onKeyDown={onKeyDown}
                    placeholder="What would you like to know about Bill?"
                    rows={1}
                    className="flex-1 bg-transparent text-sm resize-none outline-none leading-relaxed py-2.5"
                    style={{ color: 'var(--text)', maxHeight: '140px', overflowY: 'auto' }}
                  />
                  <div className="mb-1.5">
                    <SendButton size={38} />
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Suggestion chips */}
            <motion.div
              className="mt-3.5 w-full"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.4 }}
            >
              <SuggestionChips visible onSelect={handleChipSelect} />
            </motion.div>

            {/* Tool logos section */}
            <motion.div
              className="w-full mt-10 max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.57, duration: 0.5 }}
            >
              <ToolLogos
                onViewProjects={(toolId) => {
                  if (toolId in PLATFORMS) setOverlay({ open: true, platformId: toolId });
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Back button (fixed, slides in when chat is active) ── */}
      <AnimatePresence>
        {hasMessages && (
          <motion.button
            key="back-btn"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setMessages([])}
            aria-label="Back to home"
            className="flex items-center gap-1.5"
            style={{
              position:             'fixed',
              top:                  68,
              left:                 20,
              zIndex:               9989,
              padding:              '6px 14px 6px 10px',
              background:           'rgba(255,255,255,0.06)',
              border:               '1px solid rgba(255,255,255,0.10)',
              borderRadius:         20,
              backdropFilter:       'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color:                'var(--text-muted)',
              fontSize:             12,
              fontWeight:           600,
              cursor:               'pointer',
              letterSpacing:        '0.01em',
              transition:           'background 0.18s, border-color 0.18s, color 0.18s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background    = 'rgba(255,255,255,0.10)';
              e.currentTarget.style.borderColor   = 'rgba(255,255,255,0.18)';
              e.currentTarget.style.color         = 'var(--text)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background    = 'rgba(255,255,255,0.06)';
              e.currentTarget.style.borderColor   = 'rgba(255,255,255,0.10)';
              e.currentTarget.style.color         = 'var(--text-muted)';
            }}
          >
            <ArrowLeft size={12} strokeWidth={2.2} />
            Back
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Message list (chat mode only) ── */}
      {hasMessages && (
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 max-w-2xl w-full mx-auto" style={{ paddingTop: 72, paddingBottom: 16 }}>
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                isLatest={i === messages.length - 1}
                isStreaming={isLoading && i === messages.length - 1 && msg.role === 'assistant'}
                onViewProjects={(toolId) => {
                  if (toolId in PLATFORMS) setOverlay({ open: true, platformId: toolId });
                }}
              />
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 mb-3"
              >
                <div
                  className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden"
                  style={{
                    border:     '1px solid rgba(96,165,250,0.4)',
                    boxShadow:  '0 0 12px rgba(96,165,250,0.2)',
                    background: 'var(--surface-2)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/avatar-frames/frame-0001.webp"
                    alt="Bill"
                    draggable={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '41% 0%', display: 'block' }}
                  />
                </div>
                <div
                  className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm"
                  style={{
                    background: 'var(--msg-bot-bg)',
                    border:     '1px solid var(--msg-bot-border)',
                    borderLeft: '2px solid rgba(96,165,250,0.45)',
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--accent)' }}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ── Chat-mode input (bottom, only when messages exist) ── */}
      {hasMessages && (
        <div className="w-full max-w-2xl mx-auto px-4 pt-2 pb-24">
          {/* Quick chips — always visible, single-row scrollable */}
          <div className="mb-2.5">
            <SuggestionChips visible={!isLoading} onSelect={handleChipSelect} scrollable />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-2 rounded-2xl p-1 pl-4"
            style={{
              background:  'var(--form-bg)',
              border:      '1px solid var(--border)',
              boxShadow:   '0 0 0 1px transparent',
              transition:  'box-shadow 0.2s',
            }}
            onFocus={e  => { (e.currentTarget as HTMLFormElement).style.boxShadow = '0 0 0 1.5px rgba(96,165,250,0.28)'; }}
            onBlur={e   => {
              if (!e.currentTarget.contains(e.relatedTarget))
                (e.currentTarget as HTMLFormElement).style.boxShadow = '0 0 0 1px transparent';
            }}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={handleTextareaChange}
              onKeyDown={onKeyDown}
              placeholder="Ask me anything…"
              rows={1}
              className="flex-1 bg-transparent text-sm resize-none outline-none py-3 leading-relaxed"
              style={{ color: 'var(--text)', maxHeight: '140px', overflowY: 'auto' }}
            />
            <div className="mb-1 mr-1">
              <SendButton size={34} />
            </div>
          </form>

          <p className="text-center text-xs mt-2" style={{ color: 'var(--footer-text)' }}>
            Powered by Groq · Llama 3.3 70B
          </p>
        </div>
      )}

      {/* ═══════════════════════════════════════════════
          FLOATING BOTTOM BAR (always visible)
      ═══════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-4 left-4 right-4 z-[100] flex items-center justify-center"
        style={{ pointerEvents: 'none' }}
      >
        <div
          className="flex items-center rounded-full overflow-hidden"
          style={{
            background:           'var(--bottombar-bg)',
            border:               '1px solid var(--bottombar-border)',
            backdropFilter:       'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow:            'var(--bottombar-shadow)',
            pointerEvents:        'auto',
          }}
        >
          {/* Book a free call */}
          <a
            href="https://calendly.com/automatewithbill/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-6 py-3.5 text-xs font-medium group"
            style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.18s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Phone size={12} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span className="hidden sm:inline">Book a free call</span>
            <span className="sm:hidden">Call</span>
            <span style={{ opacity: 0.4 }}>›</span>
          </a>

          {/* Divider */}
          <div style={{ width: 1, height: 20, background: 'var(--bottombar-divider)' }} />

          {/* Email */}
          <a
            href="mailto:automatewithbill@gmail.com"
            className="flex items-center gap-2 px-4 sm:px-6 py-3.5 text-xs font-medium"
            style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.18s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Mail size={12} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span className="hidden sm:inline">automatewithbill@gmail.com</span>
            <span className="sm:hidden">Email</span>
          </a>

          {/* Divider */}
          <div style={{ width: 1, height: 20, background: 'var(--bottombar-divider)' }} />

          {/* View certifications */}
          <button
            onClick={() => setCertsOpen(true)}
            className="flex items-center gap-2 px-4 sm:px-6 py-3.5 text-xs font-medium"
            style={{
              color: 'var(--text-muted)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.18s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <BadgeCheck size={12} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span className="hidden sm:inline">View my certifications</span>
            <span className="sm:hidden">Certs</span>
            <span style={{ opacity: 0.4 }}>›</span>
          </button>
        </div>
      </motion.div>

      {/* ── Overlays ── */}
      <ProjectsOverlay
        isOpen={overlay.open}
        platform={overlay.platformId && overlay.platformId in PLATFORMS
          ? PLATFORMS[overlay.platformId as keyof typeof PLATFORMS]
          : null}
        onClose={() => setOverlay({ open: false, platformId: null })}
      />

      <CertificationsOverlay isOpen={certsOpen} onClose={() => setCertsOpen(false)} />
    </div>
  );
}
