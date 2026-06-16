# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a multi-feature Japanese educational and financial AI application deployed as a Next.js monolith on Vercel. Key features:

- **英検2級 AI模擬試験** (`/exam`) — Eiken Grade 2 mock exam (vocab, reading, writing) with AI scoring and weak-point analysis
- **面接練習** (`/interview`) — 5-question interview simulation with AI scoring
- **国策銘柄分析** (`/stock`) — Policy-driven stock screener tracking Japanese government fiscal policy ("骨太方針") alignment
- **数学チャレンジ** (`/math`) — Math problem practice
- **メンタルトレーニング** (`/mental-training`) — Youth psychological coaching

## Commands

### Main app (Next.js, root)
```bash
npm run dev      # Dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint via Next.js
npm start        # Production server
```

### Sub-projects (each has its own package.json)
```bash
# asset-app: standalone Vite+React financial app
cd asset-app && npm run dev    # http://localhost:5173

# math-app: separate Next.js app
cd math-app && npm run dev
```

There is **no test framework** — testing is manual.

## Architecture

### Tech Stack
- **Next.js 16** (App Router) + **TypeScript 5** (strict mode)
- **Tailwind CSS 3** with custom animations (`fade-in-up`, `float`, `shimmer`, `spin-slow`, `count-up`)
- **Anthropic SDK** (`@anthropic-ai/sdk`) — all AI generation/scoring goes through Claude
- **Yahoo Finance** (`yahoo-finance2`) — stock quote/search data
- **Vercel KV** (`@vercel/kv`) — serverless key-value store
- **Lucide React** — icons throughout

### Directory Layout
```
app/                  # Next.js pages + API routes
  page.tsx            # Home/landing
  exam/               # Eiken exam (3-phase: loading → questions → results)
  results/            # Exam scoring display + AI analysis
  interview/          # Interview simulation
  stock/              # Stock dashboard, [ticker]/ detail, screener/, screener2/, history/, heatmap/
  math/               # Math challenge
  mental-training/    # Coaching + coach/
  api/                # 21 serverless API routes (60s Vercel Hobby timeout)
lib/
  types.ts            # Core interfaces (ExamData, ExamResult, SectionScore, Analysis, etc.)
  storage.ts          # localStorage helpers (max 10 saved exam results)
  math-problems.ts    # Math problem definitions (~22KB, 6 topics)
  useSpeechRecognition.ts  # Web Speech API hook
  stock/              # Yahoo Finance client, policy scoring, stock utilities
asset-app/            # Separate Vite+React asset management project
math-app/             # Separate Next.js math project
docs/                 # Requirements docs
```

### API Routes (`app/api/`)
All are serverless functions with 60s max timeout (Vercel Hobby tier).

| Route | Purpose |
|-------|---------|
| `generate-exam/vocab` | Streams vocab/grammar questions |
| `generate-exam/reading` | Streams reading passage + questions |
| `generate-exam/writing` | Streams essay prompt |
| `evaluate-writing` | Scores essay (0–16 points, 4 criteria) |
| `analyze-results` | AI weak-area analysis + 2-week study plan |
| `generate-interview` | 5 interview questions |
| `evaluate-interview` | Scores interview responses |
| `mental-training` | Saves coaching session |
| `stock/quote` | Real-time quotes |
| `stock/analyze` | AI policy-alignment scoring |
| `stock/screener` | Theme-based stock filter |
| `stock/screener2` | Keyword-based screener |
| `stock/business-analysis`, `company-detail`, `market-research`, `policy-history` | Deep stock analysis |

### AI Streaming Pattern
Long-running AI responses use Anthropic streaming. The API route creates a `ReadableStream`, pipes Anthropic SDK chunks into it, and the frontend reads the stream incrementally updating progress bars. Character-count targets: vocab ~3500 chars, reading ~5500, writing ~700.

### Data Storage
- **All user data lives in `localStorage`** — no backend database.
- Keys: `eiken_exam_results` (max 10), `eiken_current_result`
- API keys are server-side only (`ANTHROPIC_API_KEY` via Vercel env vars)

### Environment Variables
Copy `.env.example` to `.env.local`:
```
ANTHROPIC_API_KEY=your_api_key_here
CLAUDE_MODEL=claude-sonnet-4-6   # Optional; defaults to claude-sonnet-4-6
```
Supported model values: `claude-opus-4-8`, `claude-sonnet-4-6`, `claude-haiku-4-5-20251001`

## Key Conventions

- **Path alias**: `@/*` resolves to the repo root (e.g. `@/lib/types`).
- **TypeScript strict mode** is on. `asset-app/` and `math-app/` are excluded from the root `tsconfig.json`.
- **AI cost**: ~¥20–35 per exam attempt. Prefer Sonnet over Opus for new features unless reasoning quality is critical.
- **Vercel Hobby limits**: 60s function timeout, no background jobs. Streaming is used to stay within this limit.
- **Japanese content**: Exam questions, stock analysis, coaching, and UI text are primarily Japanese. Preserve language when editing those features.
- **Stock policy data** in `lib/stock/` encodes 24 years of 骨太方針 themes — treat this as domain knowledge, not boilerplate.

## Deployment

Push to `main` → Vercel auto-deploys. Set `ANTHROPIC_API_KEY` in the Vercel dashboard environment variables (not in `.env.local` for production).
