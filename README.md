# Edinburgh IELTS Studio

An integrated IELTS LMS covering **Listening, Reading, Writing, and Speaking** (both **Academic** and **General Training**), built with **Next.js 16.5**, **React 19**, **Tailwind CSS v4**, and an **OpenAI-compatible AI engine** (pre-configured for **NusaGate**).

## Key Features

- **4 IELTS Modules + Full Mock Test (`2h 45m`)**:
  - **Listening**: Multi-speaker British/Australian Web Speech TTS (Safari-chunked), Play-once exam mode, transcript reveal, deterministic answer check, and AI distractor explanation.
  - **Reading**: Split-pane passage & interactive questions (`TFNG`, `YNNG`, `MCQ`, `Matching Headings`, `Completion`, `Short Answer`) with official Academic vs General Training band curves.
  - **Writing**: Academic Task 1 SVG visual renderer (`line`, `bar`, `pie`, `table`, `process`) & General Training Letters (`formal`, `semi-formal`, `informal`), Task 2 essays, live word counters, strict 4-criteria IELTS rubric grading, and Band 8+ rewrites.
  - **Speaking**: Interactive AI Examiner (`Part 1`, `Part 2` Cue Card with 1m prep / 2m talk timers, `Part 3`), live speech-to-text, `MediaRecorder` self-playback (`audio/mp4` Safari fallback), and manual text editing.
- **LMS Experience**:
  - Pre-test **Exercise Lobby** & **Full Mock Lobby** (standby timer until start, Bank Soal vs AI Generate, built-in **Strategy Guide**).
  - **21 Offline Starter Pack Sets** (`0` tokens) across all 4 modules + local cache for AI-generated sets.
  - **Course Progress**, **Study Streak**, **Today's Plan**, **Practice Focus** accuracy tracker, clickable **Recent Sessions** review, and **Vocabulary & Mistake Notebook** with **Flashcards**.
  - **Light Mode Default** (*Edinburgh Morning Mist*) + **Dark Mode** (*Edinburgh Twilight*) with iOS-style frosted glass Bento layout.
  - **4-Step Setup Wizard** on first visit + **AI Loading Overlay** with progress bar and supportive quotes.

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local   # optional: configure server-side AI key + passcode
npm run dev
```

- Desktop: `http://localhost:3000`
- Mobile on same Wi-Fi: `http://<laptop-lan-ip>:3000` (`package.json` binds `-H 0.0.0.0` and `next.config.ts` auto-allows local IPv4 origins in dev).

## Recommended NusaGate Models

Configure in **Settings** (or via `.env.local` server-side key):
- **Base URL**: `https://api.nusagate.com/v1`
- **Generator / Speaking**: `gpt-6-luna` (lowest input cost, fast latency) or `glm-5.3-flash` (lowest output cost)
- **Writing / Review Grader**: `deepseek-v4.1-flash` (strong rubric reasoning)

## Security Overview

- **Server-Side Key + Passcode (Recommended for Hosting)**: Set `AI_API_KEY`, `AI_BASE_URL`, and `APP_PASSCODE` on the server. Users unlock AI with the passcode (`HttpOnly` HMAC-SHA256 cookie, rate-limited after 5 failed attempts), so the API key never enters the browser.
- **SSRF Protection**: `/api/ai` forces HTTPS in production and blocks private, loopback, and cloud metadata IPs.
- **Security Headers**: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy` configured in `next.config.ts`.

## Documentation

- [DEPLOY.md](./DEPLOY.md) — Homelab deployment (Node/PM2/systemd, Cloudflare Tunnel / Caddy / Nginx HTTPS for Safari Mic).
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Codebase map, `localStorage` schemas, API contracts, token optimization, and Safari workarounds for maintainers & AI agents.
- [AGENTS.md](./AGENTS.md) — Coding & verification rules for AI agents.

## Scripts

```bash
npx tsc --noEmit   # TypeScript check
npm run lint       # ESLint (React 19 + Next.js 16.5 rules)
npm run build      # Production build
npm run start      # Production server
```
