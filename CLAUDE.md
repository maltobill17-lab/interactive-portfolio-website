# Portfolio Website — Claude Guidelines

## Project Overview

A high-end interactive personal portfolio website. The goal is to produce something visually unforgettable — not a generic developer portfolio. Every design decision should reflect intentionality, craftsmanship, and a clear aesthetic point-of-view.

---

## Tech Stack

- **Framework:** Next.js (App Router, React Server Components by default)
- **Styling:** Tailwind CSS — check `package.json` to determine v3 vs v4 before writing config
- **Animation:** Framer Motion for UI interactions; GSAP (ScrollTrigger) only for isolated full-page scrolltelling or canvas backgrounds — never mix both in the same component tree
- **Icons:** `@phosphor-icons/react` or `@radix-ui/react-icons` — check which is installed before importing
- **3D/Canvas:** Three.js / WebGL for isolated canvas backgrounds only

## Dependency Rule

Before importing any third-party library, check `package.json` first. If it's missing, output the install command before writing code that uses it.

---

## Design Configuration (Global Dials)

| Dial | Value | Meaning |
|---|---|---|
| `DESIGN_VARIANCE` | **8** | Asymmetric layouts, masonry, fractional grid units, large empty zones |
| `MOTION_INTENSITY` | **6** | Fluid CSS transitions + `animation-delay` cascades; Framer Motion for interactions |
| `VISUAL_DENSITY` | **4** | Normal daily-app spacing — breathable but not art-gallery sparse |

These are the baseline values. Adjust only when the specific section's purpose demands it (e.g., a data section may warrant higher density).

---

## Architecture Rules

### Component Model
- Default to **React Server Components**. Add `'use client'` only at the leaf component level when interactivity or motion is needed.
- Any perpetual animation or Framer Motion hook (`useMotionValue`, `useTransform`) **must** live in an isolated `'use client'` leaf — never in a parent layout.
- Wrap providers in a `'use client'` boundary component.

### State
- Local `useState`/`useReducer` for isolated UI state.
- Global state only to avoid deep prop-drilling — not arbitrarily.
- **Never** use `useState` for magnetic hover or continuous animations — use `useMotionValue` outside the render cycle.

### Layout & Spacing
- Contain page layouts with `max-w-[1400px] mx-auto` or `max-w-7xl`.
- Full-height sections: always `min-h-[100dvh]` — **never** `h-screen`.
- Multi-column layouts: use **CSS Grid**, never flexbox percentage math (`w-[calc(33%-1rem)]`).
- At `DESIGN_VARIANCE 8`: use fractional grid columns (`grid-template-columns: 2fr 1fr 1fr`), massive asymmetric padding, overlapping elements (`-mt-8`, `translate-y`).
- **Mobile override (mandatory):** any layout above `md:` must collapse to strict single-column (`w-full px-4 py-8`) below 768px — no horizontal scrolling.

---

## Design Rules

### Typography
- **Display/Headlines:** `text-4xl md:text-6xl tracking-tighter leading-none`
- **Body:** `text-base text-gray-600 leading-relaxed max-w-[65ch]`
- **Allowed fonts:** `Geist`, `Outfit`, `Cabinet Grotesk`, `Satoshi` — use fonts that are beautiful, unique, and characterful
- **Banned fonts:** `Inter`, `Roboto`, `Arial`, `system-ui` — never use these
- **Serif fonts:** only for editorial/creative sections; never on dashboards or technical UI
- Hero heading should not scream — control hierarchy with weight and color, not just massive scale

### Color
- Max **1 accent color**. Saturation < 80%.
- Use absolute neutral bases: `Zinc` or `Slate` scale.
- Good accent examples: Emerald, Electric Blue, Deep Rose — context-specific only
- **Banned:** purple/blue AI gradient aesthetic, neon glows, oversaturated accents, gradient text on large headers
- No pure black (`#000000`) — use Zinc-950, Off-Black, or Charcoal
- Stick to one palette throughout — never mix warm and cool grays in the same project
- Use CSS variables for color consistency

### Layout
- **Banned:** centered Hero/H1 when `DESIGN_VARIANCE > 4` — use Split Screen (50/50), Left-Aligned content / Right-Aligned asset, or Asymmetric Whitespace instead
- **Banned:** 3-column equal card layouts — use 2-column zig-zag, asymmetric grid, or horizontal scroll instead
- Use cards only when elevation communicates hierarchy; prefer `border-t`, `divide-y`, or negative space for grouping

### Shadows & Materiality
- When a shadow is used, tint it to the background hue — no generic drop shadows
- Glassmorphism: go beyond `backdrop-blur` — add `border-white/10` inner border and `shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]` for edge refraction
- Use `rounded-[2.5rem]` for major containers in Bento/card layouts

### Backgrounds
- Create atmosphere and depth — no plain solid color backgrounds
- Use gradient meshes, noise textures, geometric patterns, layered transparencies, grain overlays
- Grain/noise filters must be on `fixed inset-0 z-50 pointer-events-none` pseudo-elements — never on scrolling containers

---

## Motion Rules

At `MOTION_INTENSITY 6`:
- Use `transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1)` for interactive elements
- Use `animation-delay` cascades for load-in reveals
- Animate exclusively via `transform` and `opacity` — never `top`, `left`, `width`, `height`
- Apply spring physics for all interactive Framer Motion elements: `type: "spring", stiffness: 100, damping: 20`
- Use `layout` and `layoutId` props for smooth reordering and shared element transitions
- Stagger list/grid reveals with `staggerChildren` or `animation-delay: calc(var(--index) * 100ms)`
- For `staggerChildren`: parent variants and children must be in the same Client Component tree
- Perpetual micro-animations must be memoized (`React.memo`) and isolated in their own Client Component
- `useEffect` animations must include strict cleanup functions
- Wrap dynamic lists in `<AnimatePresence>`

### Performance
- `will-change: transform` — use sparingly
- Never use `window.addEventListener('scroll')` for scroll animations — use Framer Motion scroll hooks or GSAP ScrollTrigger
- Never spam arbitrary `z-50` — use z-index only for systemic layers (sticky navbars, modals, overlays)

---

## Forbidden Patterns ("AI Tells")

These make a portfolio look generic. Avoid unconditionally:

- No Inter, Roboto, Arial, or system fonts
- No purple/blue neon gradients or outer glows
- No pure `#000000`
- No oversized screaming H1s
- No 3-equal-card feature rows
- No centered Hero sections (at current variance level)
- No generic names (John Doe, Sarah Chan) — invent realistic-sounding names
- No fake round numbers (`99.9%`, `50%`) — use organic data (`47.2%`, `+1 (312) 847-1928`)
- No startup slop brand names (Acme, Nexus, SmartFlow)
- No AI copywriting clichés: "Elevate", "Seamless", "Unleash", "Next-Gen" — use concrete verbs
- No Unsplash links — use `https://picsum.photos/seed/{random_string}/800/600` or SVG avatars
- No emojis in code, markup, or text — use Phosphor/Radix icons or SVG primitives
- No custom mouse cursors — outdated and breaks accessibility

---

## Interactive States (Mandatory)

Every interactive component must implement:
- **Loading:** skeletal loaders matching layout dimensions — no generic spinners
- **Empty state:** beautifully composed empty state with affordance
- **Error state:** clear inline error reporting
- **Tactile feedback:** on `:active`, use `-translate-y-[1px]` or `scale-[0.98]`

---

## Creative Direction

This is a personal portfolio — the design should be **unforgettable**. Pull from the creative arsenal:

- **Hero:** asymmetric layout — text left or right aligned, background image with stylistic fade into background color
- **Navigation:** consider Magnetic Button effects, Dynamic Island pill, or Floating Speed Dial
- **Sections:** Bento grid (asymmetric tiles), Sticky Scroll Stack, or Horizontal Scroll Hijack for project showcases
- **Cards:** Parallax Tilt Card, Spotlight Border Card, or Holographic Foil Card for project previews
- **Typography:** Text Scramble Effect on load, Kinetic Marquee for skills/tools
- **Backgrounds:** Mesh Gradient animated blobs, Scroll Progress Path SVG

Commit fully to one clear aesthetic direction — bold maximalism and refined minimalism both work, but half-measures produce forgettable output.

---

## Pre-Flight Checklist

Before outputting any component, verify:
- [ ] No global state used arbitrarily — only for deep prop-drilling avoidance
- [ ] Mobile layout collapses correctly (`w-full px-4 max-w-7xl mx-auto`) for high-variance designs
- [ ] Full-height sections use `min-h-[100dvh]` not `h-screen`
- [ ] `useEffect` animation blocks have cleanup functions
- [ ] Empty, loading, and error states are implemented
- [ ] Cards replaced with spacing/dividers where elevation isn't needed
- [ ] Perpetual animations isolated in their own memoized Client Components
- [ ] All third-party imports verified against `package.json`
