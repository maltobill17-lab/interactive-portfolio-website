import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { ThemeProvider } from '@/components/ThemeProvider';
import NavHeader from '@/components/NavHeader';
import CursorFx from '@/components/CursorFx';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bill Malto — AI Automation Specialist',
  description:
    "Chat with Bill's AI avatar. Ask about projects, skills, experience, and how automation can transform your business.",
  keywords: ['AI Automation', 'n8n', 'Make', 'Zapier', 'GoHighLevel', 'No-Code', 'Philippines'],
  authors: [{ name: 'Bill M. Malto' }],
  openGraph: {
    title: 'Bill Malto — AI Automation Specialist',
    description: "Chat with Bill's AI avatar. Ask anything.",
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Prevent flash of unstyled content */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else{var d=window.matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.setAttribute('data-theme',d?'dark':'light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans grain">
        <ThemeProvider>
          {/* Fixed comet + atmospheric glow background */}
          <div
            aria-hidden
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMinYMin slice"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              <defs>
                {/* Comet tail gradient: transparent at bottom, blue→white at head */}
                <linearGradient id="comet-tail" x1="0.55" y1="1" x2="0.35" y2="0">
                  <stop offset="0%"   stopColor="#818cf8" stopOpacity="0" />
                  <stop offset="35%"  stopColor="#818cf8" stopOpacity="0.25" />
                  <stop offset="72%"  stopColor="#60a5fa" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
                </linearGradient>

                {/* Soft glow filter */}
                <filter id="comet-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Head bloom */}
                <radialGradient id="comet-bloom" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#ffffff"  stopOpacity="0.75" />
                  <stop offset="35%"  stopColor="#93c5fd"  stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#3b82f6"  stopOpacity="0" />
                </radialGradient>

                {/* Center atmospheric glow */}
                <radialGradient id="atm-center" cx="50%" cy="40%" r="50%">
                  <stop offset="0%"   stopColor="#1d4ed8" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
                </radialGradient>

                {/* Bottom teal glow */}
                <radialGradient id="atm-bottom" cx="50%" cy="100%" r="50%">
                  <stop offset="0%"   stopColor="#06b6d4" stopOpacity="0.07" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Atmospheric center glow */}
              <ellipse cx="720" cy="360" rx="680" ry="420" fill="url(#atm-center)" />

              {/* Atmospheric bottom glow */}
              <ellipse cx="720" cy="900" rx="600" ry="350" fill="url(#atm-bottom)" />

              {/* Comet tail path */}
              <path
                d="M 310 710 Q 195 490 185 195"
                stroke="url(#comet-tail)"
                strokeWidth="2"
                fill="none"
                filter="url(#comet-glow)"
                opacity="0.8"
              />

              {/* Comet head bloom */}
              <ellipse cx="185" cy="195" rx="55" ry="55" fill="url(#comet-bloom)" filter="url(#comet-glow)" opacity="0.55" />

              {/* Comet bright core */}
              <circle cx="185" cy="195" r="3.5" fill="white" opacity="0.95" filter="url(#comet-glow)" />

              {/* Tiny star sparkles */}
              {[
                [420, 120, 1.2], [680, 80, 0.8], [950, 160, 1.0],
                [1100, 90, 0.7], [340, 300, 0.6], [1250, 240, 0.9],
              ].map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r as number} fill="white" opacity={0.35 + (i % 3) * 0.1} />
              ))}
            </svg>
          </div>

          <NavHeader />
          <CursorFx />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
