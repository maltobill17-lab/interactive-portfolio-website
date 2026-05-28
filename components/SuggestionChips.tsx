'use client';

import { motion, AnimatePresence } from 'framer-motion';

const CHIPS = [
  'Show me your projects',
  'What tools do you use?',
  'How can we work together?',
  'What can you automate for me?',
  "What's your background?",
];

interface SuggestionChipsProps {
  visible: boolean;
  onSelect: (text: string) => void;
  /** scrollable = single-row horizontal scroll for chat mode */
  scrollable?: boolean;
}

function ChipButton({ label, index, onSelect, compact }: {
  label: string;
  index: number;
  onSelect: (text: string) => void;
  compact?: boolean;
}) {
  return (
    <motion.button
      key={label}
      initial={{ opacity: 0, scale: 0.92, y: compact ? 0 : 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.055, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.03, y: compact ? 0 : -1 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(label)}
      className="text-xs font-medium rounded-full flex-shrink-0"
      style={{
        padding: compact ? '5px 12px' : '6px 14px',
        background: 'rgba(96,165,250,0.06)',
        border: '1px solid rgba(96,165,250,0.16)',
        color: 'var(--text-muted)',
        cursor: 'pointer',
        transition: 'background 0.18s, border-color 0.18s, color 0.18s',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background  = 'rgba(96,165,250,0.12)';
        e.currentTarget.style.borderColor = 'rgba(96,165,250,0.36)';
        e.currentTarget.style.color       = 'var(--text)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background  = 'rgba(96,165,250,0.06)';
        e.currentTarget.style.borderColor = 'rgba(96,165,250,0.16)';
        e.currentTarget.style.color       = 'var(--text-muted)';
      }}
    >
      {label}
    </motion.button>
  );
}

export default function SuggestionChips({ visible, onSelect, scrollable = false }: SuggestionChipsProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={scrollable ? 'relative w-full' : 'flex flex-wrap gap-2 justify-center px-2 max-w-xl mx-auto'}
        >
          {scrollable ? (
            <>
              {/* Single-row horizontal scroll */}
              <div
                className="flex gap-1.5"
                style={{
                  overflowX: 'auto',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  paddingBottom: 2,
                  paddingLeft: 2,
                  paddingRight: 2,
                }}
              >
                {CHIPS.map((label, i) => (
                  <ChipButton key={label} label={label} index={i} onSelect={onSelect} compact />
                ))}
              </div>
              {/* Right-edge fade so scroll is hinted */}
              <div
                className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none"
                style={{ background: 'linear-gradient(to right, transparent, var(--bg))' }}
              />
            </>
          ) : (
            CHIPS.map((label, i) => (
              <ChipButton key={label} label={label} index={i} onSelect={onSelect} />
            ))
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
