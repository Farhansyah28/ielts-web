# PROJECT_STATUS — Edinburgh IELTS Studio

> Analisis take-over. Tanggal: 2026-12-24. Branch `main`, commit `4666e58`, working tree clean.

## 1. Ringkasan Project

**Edinburgh IELTS Studio** — LMS latihan IELTS (Listening, Reading, Writing, Speaking; Academic & General Training) berbasis AI, self-hosted, open-source. Bisa jalan 100% tanpa API key lewat 150 paket soal starter bawaan, atau pakai AI provider OpenAI-compatible mana saja. Target pengguna: latihan harian personal/keluarga di desktop & HP (iOS Safari friendly).

## 2. Tech Stack

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js 16.5.2 (App Router, Turbopack, Cache Components) |
| UI | React 19.3.1, Tailwind CSS v4, lucide-react |
| DB | `node:sqlite` (`DatabaseSync`, WAL) → `data/ielts.db`, plus `localStorage` sebagai cache/offline |
| AI | Proxy `/api/ai` (OpenAI-compatible `/chat/completions` & `/models`), BYOK client-side atau server vault |
| Auth | Passcode → cookie HMAC-SHA256 HttpOnly, rate limit brute-force |
| Deploy | Docker Compose (node:22-slim) / bare-metal Node 22.13+ |
| Bahasa | TypeScript 5, tanpa test framework |

## 3. Struktur Folder Penting

```
src/app/page.tsx              # Shell utama LMS (47KB — component terbesar, dashboard + module switcher)
src/app/api/ai/route.ts       # Proxy AI (SSRF guard, max_tokens clamp, timeout 45s)
src/app/api/auth/route.ts     # Passcode check + cookie session
src/app/api/storage/route.ts  # SQLite sync (passcode-gated, 2MB cap, strip apiKey)
src/app/api/weather/route.ts  # Open-Meteo cuaca Edinburgh untuk backdrop (revalidate 15m)
src/app/globals.css           # Tema :root (dark) + [data-theme="light"] (default)
src/components/*              # 4 modul skill + MockTestRunner, Lobby, Wizard, Settings, Notebook, Scratchpad
src/lib/types.ts              # Domain types
src/lib/storage.ts            # Semua key localStorage + import/export
src/lib/ai-client.ts          # SYSTEM prompts (cached), callJsonAI + JSON repair, generators/graduers
src/lib/server-auth.ts        # HMAC cookie, timingSafeEqual, validateUpstreamUrl (SSRF)
src/lib/speech.ts             # Safari-safe TTS queue, SpeechRecognition, MediaRecorder
src/lib/offline-grader.ts     # Penilaian speaking tanpa AI (marker heuristik)
src/lib/starter-pack.ts       # Orkestrasi 20 bundle mock (15 shared + 5 exclusive)
src/lib/packs/*.ts            # Bank soal statis (~260KB total)
src/lib/sqlite-db.ts          # Singleton node:sqlite
data/ielts.db                 # SQLite runtime (TIDAK di-track git; -wal/-shm ada)
```

## 4. Cara Menjalankan Lokal

Prasyarat: Node `22.13+` / `24` (butuh `node:sqlite`), npm.

```bash
npm install
cp .env.example .env.local   # opsional
npm run dev                  # -H 0.0.0.0, port 3000
```

Verifikasi (wajib sebelum selesai kerja):

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Status saat ini: **ketiganya PASS** (tsc clean, lint clean, build sukses ~10s).

Docker: `docker compose up -d --build`, port host default `3006` (`APP_PORT`).

### Env vars (dari `.env.example`, tanpa nilai)

| Variabel | Fungsi |
| --- | --- |
| `AI_BASE_URL` | Base URL provider OpenAI-compatible |
| `AI_API_KEY` | Key server (server vault mode) |
| `APP_PASSCODE` | Passcode unlock AI + SQLite sync |
| `SQLITE_DB_PATH` | (Opsional) path custom `ielts.db` |

`.env.local` **belum ada** di mesin ini → jalan tanpa server AI; AI hanya via key browser.

## 5. Arsitektur & Alur Data

```
Browser (React 19)
  ├─ state belajar → localStorage (9 key, prefix edinburgh_ielts_*) → auto-sync → /api/storage
  │                                                        └→ kv_store di data/ielts.db (passcode-gated)
  ├─ generate/grade AI → /api/ai (proxy) → provider eksternal
  │     ├─ mode server vault: AI_API_KEY server (cookie unlocked)
  │     └─ mode BYOK: key dari localStorage user
  ├─ auth → /api/auth (passcode → HttpOnly HMAC cookie, rate limit 5x/5min per IP)
  └─ backdrop → /api/weather (Open-Meteo, cache 15m)

Skor: objektif deterministik (ielts.ts, kurva AC vs GT) + subjektif via AI (callJsonAI, repair+retry)
Offline fallback: offline-grader.ts (speaking), AI dilewati utk Starter Pack / skor 100% (hemat token)
```

Kontrak penting: `apiKey` tidak pernah ikut ke SQLite / Export JSON; `validateUpstreamUrl` wajib dipakai (jangan di-bypass); state client-only di-load via `useEffect` + `setTimeout(0)` (aturan React 19 ESLint).

## 6. Status Fitur

| Fitur | Status |
| --- | --- |
| 4 modul skill + Full Mock 2h45m | ✅ Selesai |
| 150 paket starter (0 token) | ✅ Selesai |
| Dashboard/streak/vocab/mistakes/flashcards | ✅ Selesai |
| Setup Wizard + Settings + BYOK/auto-fetch models | ✅ Selesai |
| Server vault mode (passcode + cookie) | ✅ Selesai |
| SQLite sync + Docker + offline fallback | ✅ Selesai |
| Scratchpad iPad (HiDPI canvas, auto-save) | ✅ Selesai (commit terakhir) |
| Speaking offline estimator + live weather | ✅ Selesai |
| **Official Sample Pack** (9 listening + 1 speaking, audio MP3 resmi) | ✅ Selesai (2026-12-24) — `src/lib/packs/official.ts` + `public/audio/` (18 MP3, ~36 MB) |
| **Official Reading Pack** (AC 40 soal 3 passage + GT 40 soal 3 section, full text + answer key resmi Cambridge 2024/2025) | ✅ Selesai (2026-12-24) |
| **Official Writing Pack** (AC: bar chart + line graph + brick process; GT: 2 surat formal; 5 set Task1+Task2) | ✅ Selesai (2026-12-24) — chart data diekstrak dari gambar PDF |
| **Tests** | ⚠️ Setengah — 0 unit test framework, tapi ada 3 script: `scripts/check-official.ts` (jiti, 27 check PASS), `scripts/dump-official-questions.ts` (dump key), `scripts/e2e-mock.py` (Playwright E2E full mock: 23/23 + 40/40 + overall 9.0 + speaking 16 turns, ALL PASS) |
| **i18n / multi-user account** | ❌ Belum (single-user passcode by design) |

Tanpa TODO/FIXME/HACK di kode. 1 `console.error` (diagnostic JSON parse) — wajar.

## 7. Dependency Check

Semua deps minor-upgradeable saja, tidak ada yang broken:
- `next` 16.5.2 → 16.5.3, `tailwindcss`/`turbopack` 4.3.3 → 4.3.5, `lucide-react` 1.92 → 1.96, `eslint-config-next` → 16.5.3
- `@types/node` 20 vs latest 26, `typescript` 5.9 vs 7 — sengaja dipin, jangan upgrade sembarangan (Next 16 + React 19 combo)

## 8. Risiko & Code Smell

1. **`src/app/page.tsx` 47KB** — god component; kandidat refactor ke sub-routes/sub-components kalau mau extend dashboard.
2. **`node:sqlite` masih experimental** — warning muncul tiap run; API bisa berubah antar minor Node.
3. **SQLite sync hanya passcode-gated, bukan per-user** — semua data dalam satu `kv_store`; aman untuk keluarga, tidak untuk multi-user nyata.
4. **`data/ielts.db` untracked tapi ada -wal/-shm di working dir** — pastikan backup ikut nge-cover WAL, dan `.gitignore` konsisten.
5. **SSRF + cookie security** — sudah bagus (`validateUpstreamUrl`, timingSafeEqual, rate limit); jangan bypass.
6. **Tidak ada test** — perubahan di `ielts.ts` (skoring) atau `storage.ts` (schema localStorage) paling berisiko merusak data diam-diam.
7. Schema localStorage berversi `_v1` — migrasi kalau bentuk data berubah; belum ada mekanisme migrasi.

## 9. Hal yang Butuh Keputusan / Info dari Lu

- Mau lanjut versi patch dependency (next 16.5.3, dll) atau freeze?
- Prioritas: tambah test (vitest?) atau fitur baru?
- `.env.local` belum ada di mesin lu — perlu AI key asli buat testing server vault, atau cukup BYOK browser?

## 10. Pertanyaan Terbuka

- Apakah scratchpad (fitur terakhir) sudah diverifikasi di iPad asli? Commit-nya baru, belum ada catatan manual test.
- Multi-user (tiap anggota keluarga punya progres sendiri) masuk roadmap atau tetap single-user?
- Deploy target lu: homelab Docker (port 3006) atau VPS/PM2? Ngaruh ke setup proxy/HTTPS buat mic iOS.
