# Architecture & Maintainer Guide

This document explains the internal architecture of **Edinburgh IELTS Studio** so any developer or AI agent can maintain or extend it safely.

## 1. Tech Stack & Constraints

- **Next.js `16.5.2`** (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **React `19.3.1`** with strict `eslint-plugin-react-hooks` (React Compiler rules enabled: **never** call `setState` synchronously inside `useEffect`, **never** mutate render variables inside `.map()`).
- **Tailwind CSS v4** (`@import "tailwindcss";` in `src/app/globals.css`).
- **Persistence**: Built-in **SQLite (`node:sqlite`, `data/ielts.db`)** synced via `/api/storage` (requires unlocked `APP_PASSCODE` cookie in production), paired with browser `localStorage` as instant cache/offline fallback and JSON export/import.

## 2. File Map

### App Routes & API
- `src/app/layout.tsx` — Google Fonts (`Plus Jakarta Sans`, `Cormorant Garamond`, `JetBrains Mono`), viewport (`viewportFit: 'cover'`), default `data-theme="light"`.
- `src/app/globals.css` — Theme CSS variables (`:root` dark + `:root[data-theme="light"]` Edinburgh Morning Mist), `.ios-glass*` surfaces, iOS `<input>` 16px anti-zoom media query.
- `src/app/page.tsx` — Main LMS shell (Desktop sticky left glass rail, mobile header/nav, Bento dashboard, Course Progress + Streak + Today's Plan, clickable Recent Sessions review modal, module switcher).
- `src/app/api/ai/route.ts` — `POST /api/ai`: OpenAI-compatible proxy supporting both server-side `AI_API_KEY` (when unlocked via cookie) and client-supplied key, SSRF validation, `max_tokens` clamp (`<= 4500`), 45s timeout.
- `src/app/api/auth/route.ts` — `GET / POST / DELETE /api/auth`: checks status (`serverKeyConfigured`, `unlocked`, `passcodeConfigured`, `syncAuthorized`), verifies `APP_PASSCODE` with 5-attempt / 5-minute IP rate limit, sets/clears `HttpOnly` HMAC-signed cookie.
- `src/app/api/storage/route.ts` — `GET / PUT /api/storage`: passcode-gated cross-device SQLite sync (max 2 MB body, strips `apiKey` server-side).
- `src/lib/sqlite-db.ts` — `node:sqlite` (`DatabaseSync`) singleton with WAL mode storing allowlisted user keys in `kv_store` (`data/ielts.db` or `SQLITE_DB_PATH`).

### Core Libraries (`src/lib/`)
- `src/lib/types.ts` — Domain types (`AISettings`, `ExamMode`, `ListeningTest`, `ReadingTest`, `WritingTest`, `SpeakingTest`, `ChartSpec`, `ObjectiveQuestion`, `AttemptRecord`, `VocabEntry`, `MistakeEntry`).
- `src/lib/storage.ts` — `localStorage` persistence + `buildLearnerContext()`, `getCompletedTestMap()`, `getStudyActivity()`, `loadSavedTests()`, `saveGeneratedTest()`, `exportAllData()`, `importAllData()`.
- `src/lib/ielts.ts` — Official IELTS 0.5 rounding (`averageIeltsBand`), `rawScoreToBand` (separate curves for Academic vs General Reading), `isObjectiveAnswerCorrect`, `countWords`, `formatDuration`.
- `src/lib/ai-client.ts` — Prompt-cached `SYSTEM_*` prompts, `callJsonAI` (local JSON repair + 1 low-temp retry), `isAIReady`, `getServerAIStatus`, `unlockServerAI`, `lockServerAI`, adaptive generators & graders.
- `src/lib/server-auth.ts` — HMAC cookie signing/verification, `timingSafeEqual` passcode check, `isHttpsRequest`, `validateUpstreamUrl` (SSRF blocker).
- `src/lib/speech.ts` — Safari-safe sentence-chunked TTS queue (`playSpeechQueue`, `unlockSpeech`), `SpeechRecognition` wrapper (`continuous=false` on Safari), `MediaRecorder` (`audio/mp4` vs `audio/webm`).
- `src/lib/starter-pack.ts` — 21 built-in 0-token sets (`STARTER_LISTENING_SETS`, `ACADEMIC_READING_SETS`, `GENERAL_READING_SETS`, `ACADEMIC_WRITING_SETS`, `GENERAL_WRITING_SETS`, `STARTER_SPEAKING_SETS`).
- `src/lib/strategies.ts` — Cheat sheets rendered inside the Lobby `Strategy` tab.

### UI Components (`src/components/`)
- `EdinburghBackdrop.tsx` — Theme-aware twilight/morning gradient, stone grid, Castle & Arthur's Seat SVG silhouette.
- `ExerciseLobby.tsx` — Shared pre-test LMS lobby for Listening, Reading, Writing, Speaking (standby timer, Bank Soal with `Best X.X` badges, AI Generate, Strategy Guide).
- `AILoadingOverlay.tsx` — Progress overlay shown during AI generation, grading, and AI objective analysis (rotates 8 supportive English quotes).
- `ObjectiveQuestions.tsx` — Shared renderer for `tfng`, `ynng`, `mcq`, `matching_headings`, `completion`, `short_answer` + post-submit key/evidence display.
- `ChartRenderer.tsx` — Pure SVG renderer for Academic Writing Task 1 (`line`, `bar`, `pie`, `table`, `process`).
- `ListeningModule.tsx`, `ReadingModule.tsx`, `WritingModule.tsx`, `SpeakingModule.tsx` — 4 skill modules supporting both standalone Lobby practice and `fullMock` sequential mode (`initialTest` + `onMockComplete`).
- `MockTestRunner.tsx` — Full `2h 45m` mock orchestrator with its own Lobby (Starter Bundle vs AI Fresh Exam).
- `SetupWizard.tsx`, `SettingsModal.tsx`, `NotebookModal.tsx` — Onboarding wizard, AI/track/backup settings, and Vocab/Flashcards/Mistakes modal.

## 3. `localStorage` Keys

All keys live in `src/lib/storage.ts`:
- `edinburgh_ielts_settings_v1` (`AISettings`)
- `edinburgh_ielts_mode_v1` (`'academic' | 'general'`)
- `edinburgh_ielts_theme_v1` (`'light' | 'dark'`)
- `edinburgh_ielts_onboarded_v1` (`boolean`)
- `edinburgh_ielts_history_v1` (`AttemptRecord[]`, max 100)
- `edinburgh_ielts_vocab_v1` (`VocabEntry[]`, max 300)
- `edinburgh_ielts_mistakes_v1` (`MistakeEntry[]`, max 300)
- `edinburgh_ielts_qstats_v1` (`Record<QuestionType, { correct, total }>`)
- `edinburgh_ielts_saved_tests_v1` (last 6 AI-generated sets per module)

## 4. Key Design Patterns & Guardrails

1. **Token Optimization**:
   - Invariant instructions + minified schemas stay at the top in `SYSTEM_*` constants (`src/lib/ai-client.ts`) to trigger provider prompt cache hits.
   - `reviewObjectiveMistakes` skips AI calls (`0` tokens) for Starter Pack tests (`!test.isAiGenerated`), offline browsers, empty keys, or `100%` scores, and otherwise sends only wrong/blank items.
   - `generateExaminerReply` sends only the last 4 turns (`turns.slice(-4)`).
2. **Simultaneous Objective + AI Result Reveal**:
   - In `ListeningModule` & `ReadingModule`, `handleSubmit` awaits `reviewObjectiveMistakes` (while showing `AILoadingOverlay`) BEFORE calling `setSubmitted(true)` so right/wrong marks and AI explanations appear together.
3. **Hydration Safety**:
   - Never read `localStorage`, `window.SpeechRecognition`, or `new Date()` synchronously inside initial `useState` when SSR output differs. Load client-only state inside `useEffect` via `window.setTimeout(..., 0)` (satisfies React 19 `react-hooks/set-state-in-effect` and prevents hydration mismatches).
4. **Safari / iOS Compatibility**:
   - `unlockSpeech()` must be invoked synchronously inside user tap handlers.
   - Long TTS lines are split into `<=175`-char sentence chunks in `src/lib/speech.ts`.
   - `globals.css` enforces `16px` inputs below `768px` to prevent iOS auto-zoom and uses `dvh` heights on modals.
