# Bill Malto — AI Portfolio

An AI-native portfolio where visitors chat directly with an AI avatar representing Bill Malto, AI Automation Specialist.

## Stack

- **Next.js 15** (App Router)
- **Vercel AI SDK v4** + **Groq** (Llama 3.1 70B)
- **Framer Motion** for avatar + UI animations
- **Tailwind CSS v3**
- **Geist** font

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Add your Groq API key to `.env.local`:

```
GROQ_API_KEY=your_groq_api_key_here
```

Get a free API key at [console.groq.com](https://console.groq.com).

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Add `GROQ_API_KEY` as an environment variable in your Vercel project dashboard.

Or connect your GitHub repo at [vercel.com](https://vercel.com) and deploy automatically.

---

## Switching to OpenAI

Install the OpenAI provider:

```bash
npm install @ai-sdk/openai
```

Update `app/api/chat/route.ts`:

```ts
import { createOpenAI } from '@ai-sdk/openai';
const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
// model: openai('gpt-4o-mini')
```

Add `OPENAI_API_KEY` to `.env.local`.

---

## Project Structure

```
├── app/
│   ├── api/chat/route.ts   # Streaming AI endpoint
│   ├── globals.css         # Design tokens + base styles
│   ├── layout.tsx          # Root layout + fonts + metadata
│   └── page.tsx            # Main chat UI
├── components/
│   ├── Avatar.tsx          # Animated SVG character (idle/thinking/happy)
│   ├── ChatMessage.tsx     # User + assistant speech bubbles
│   └── SuggestionChips.tsx # Prompt suggestion buttons
├── lib/
│   └── prompt.ts           # Full AI system prompt / knowledge base
└── vercel.json
```

## Contact

- **Book a call:** https://calendly.com/automatewithbill/30min
- **Email:** automatewithbill@gmail.com
- **Portfolio:** www.automatewithbill.dev
