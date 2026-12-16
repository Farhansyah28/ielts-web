# Edinburgh IELTS Studio

Platform **LMS latihan IELTS terintegrasi berbasis AI** (**Listening, Reading, Writing, dan Speaking** untuk jalur **Academic & General Training**), dibangun dengan **Next.js 16.5 (App Router + Turbopack)**, **React 19**, **Tailwind CSS v4**, **SQLite bawaan (`node:sqlite`)**, dan dukungan **semua endpoint AI OpenAI-compatible**.

Dirancang nyaman untuk latihan harian di desktop maupun HP (termasuk **iOS Safari**), bertema **Edinburgh Morning Mist** (Light Mode default) & **Edinburgh Twilight** (Dark Mode) dengan tata letak Bento + frosted glass.

---

## Kenapa Project Ini Menarik bagi Developer?

- **100% Bisa Jalan Tanpa API Key (`0 Token`)**: Tersedia **20 set Starter Pack per modul** (`Listening`, `Reading Academic`, `Reading General`, `Writing Academic`, `Writing General`, `Speaking`) dan **20 Full Mock Bundle** (**15 shared + 5 paket eksklusif unseen**) — total **150 paket unik** siap pakai.
- **OpenAI-Compatible + Auto-Fetch `/models`**: Cukup isi `Base URL` & `API Key` dari provider mana saja (OpenAI, OpenRouter, Groq, DeepSeek, NusaGate, dll.), klik **Test & Muat Model**, daftar model yang tersedia otomatis muncul dan siap dipilih di Settings maupun Setup Wizard.
- **Database Tanpa Ribet (`node:sqlite` Built-in)**: Progres belajar, mistake log, vocabulary, dan riwayat tes tersimpan instan di browser `localStorage` sekaligus tersinkronisasi otomatis ke SQLite server (`data/ielts.db`) menggunakan modul bawaan **Node.js `22.13+` / `24`** tanpa dependency C++/ORM eksternal.
- **Mode Keamanan Server Vault (`APP_PASSCODE`)**: Cocok untuk self-hosting pribadi/keluarga — API key AI disimpan aman di `.env.local` server dan tidak pernah dikirim ke browser. Pengguna cukup memasukkan passcode untuk membuka akses AI & SQLite sync.
- **Hemat Token AI**: Menggunakan *static prompt prefix* untuk cache hit, melewati pemanggilan AI jika skor objektif 100% atau memakai Starter Pack, dan hanya mengirim item salah/kosong saat analisis distraktor.

---

## Fitur Utama

### 1. Empat Modul IELTS + Full Mock (`2 jam 45 menit`)
- **Listening**: Multi-speaker British/Australian Web Speech TTS (pemecahan kalimat aman untuk Safari), mode *play-once* seperti ujian asli, transkrip, koreksi deterministik, serta analisis jebakan distraktor.
- **Reading**: Tampilan *split-pane* teks bacaan & soal (`TFNG`, `YNNG`, `MCQ`, `Matching Headings`, `Completion`, `Short Answer`), kurva penilaian resmi terpisah untuk **Academic** vs **General Training**, dan penyorotan bukti paragraf.
- **Writing**: Renderer **SVG murni** otomatis untuk Academic Task 1 (`line`, `bar`, `pie`, `table`, `process`) serta format surat General Training (`formal`, `semi-formal`, `informal`), Task 2 essay dengan penghitung kata real-time, penilaian ketat 4 kriteria IELTS, dan contoh *Band 8+ rewrite*.
- **Speaking**: Simulasi wawancara interaktif (**Part 1, Part 2 Cue Card + timer 1m/2m, Part 3**) dengan Speech-to-Text, perekam suara `MediaRecorder` (*fallback* `audio/mp4` untuk Safari) untuk evaluasi mandiri, dan editor transkrip manual.

### 2. Pengalaman LMS Lengkap
- **Pre-Test Lobby**: Pilihan Bank Soal bawaan, riwayat soal AI tersimpan, generator soal AI adaptif, dan **Strategy Guide** per modul.
- **Dashboard & Tracking**: *Course Progress*, *Study Streak*, *Today's Plan*, pelacak akurasi per tipe soal (*Practice Focus*), modal ulasan sesi sebelumnya, serta **Vocabulary & Mistake Notebook** lengkap dengan mode **Flashcards**.
- **Setup Wizard 4 Langkah**: Onboarding cepat untuk memilih jalur ujian, target band, koneksi AI/passcode, dan uji suara browser.

---

## Tech Stack

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js `16.5.2` (App Router, Turbopack, Cache Components) |
| UI & Styling | React `19.3.1`, Tailwind CSS `v4`, Lucide Icons |
| Database | Built-in `node:sqlite` (`DatabaseSync`, WAL mode) + `localStorage` |
| AI Proxy | Route Handler `/api/ai` (kompatibel `/chat/completions` & `/models`) |
| Auth & Guard | HMAC-SHA256 `HttpOnly` cookie, `timingSafeEqual`, SSRF IP/HTTPS filter |
| Deployment | Docker (`node:22-slim`) / Docker Compose / Bare-metal Node `22.13+` |

---

## Quick Start

### Opsi 1 — Jalankan Lokal (Development)

Prasyarat: **Node.js `22.13+` atau `24`**.

```bash
git clone https://github.com/Farhansyah28/ielts-web.git
cd ielts-web
npm install
cp .env.example .env.local   # opsional: isi AI_API_KEY & APP_PASSCODE
npm run dev
```

- Buka di desktop: `http://localhost:3000`
- Buka di HP (satu jaringan Wi-Fi): `http://<ip-lokal-laptop>:3000` (script `dev` sudah mengikat `-H 0.0.0.0`)

### Opsi 2 — Docker Compose (Homelab / VPS)

```bash
git clone https://github.com/Farhansyah28/ielts-web.git
cd ielts-web
cp .env.example .env.local
# Edit .env.local -> isi AI_BASE_URL, AI_API_KEY, dan APP_PASSCODE
docker compose up -d --build
```

- Default port host: **`3006`** (dapat diubah via variabel `APP_PORT`).
- File SQLite persisten disimpan di `./data/ielts.db` (dapat diarahkan via `IELTS_DATA_DIR`).
- Untuk akses mikrofon **Speaking** di **iPhone/iPad Safari**, jalankan di balik reverse proxy **HTTPS** (Cloudflare Tunnel, Caddy, atau Nginx).

---

## Cara Pakai Provider AI (Global / BYOK vs Server Vault)

Aplikasi ini mendukung dua cara menghubungkan AI:

1. **Langsung dari Browser (Global / Open Source Users)**:
   - Buka **Settings** (atau Step 3 Setup Wizard).
   - Masukkan **Base URL** provider OpenAI-compatible Anda (misal `https://api.openai.com/v1`, `https://openrouter.ai/api/v1`, `https://api.deepseek.com/v1`, `https://api.nusagate.com/v1`) beserta **API Key**.
   - Klik **Test & Muat Model** — aplikasi akan memanggil `/models` dari provider Anda dan langsung menampilkan pilihan model pada dropdown **Generator Model** dan **Grader Model**.
   - Key yang dimasukkan di browser hanya disimpan lokal di `localStorage` dan tidak pernah ikut tersimpan ke SQLite server maupun fitur Export JSON.

2. **Server Vault Mode (Self-Hosted Aman untuk Keluarga/Tim)**:
   - Isi `AI_BASE_URL`, `AI_API_KEY`, dan `APP_PASSCODE` di `.env.local` server.
   - Pengguna cukup memasukkan `APP_PASSCODE` satu kali untuk membuka AI server & mengaktifkan SQLite Sync (`edinburgh_ai_session` cookie berlaku 30 hari).

---

## Arsitektur Keamanan

- **Cookie Session Terenkripsi**: Endpoint `/api/auth` memverifikasi passcode dengan `crypto.timingSafeEqual` dan rate-limiter anti brute-force (5 kali salah → kunci 5 menit per IP), lalu menerbitkan cookie `HttpOnly; SameSite=Lax` bertanda tangan HMAC-SHA256.
- **Proteksi SSRF**: `/api/ai` mewajibkan protokol `HTTPS` di production dan memblokir alamat `localhost`, `.local`, `.internal`, serta IP privat/CGNAT/cloud metadata.
- **SQLite Sync Terproteksi**: Endpoint `/api/storage` menolak request (`401`) di production jika belum terautentikasi passcode, membatasi ukuran payload (`2 MB`), hanya menerima key ter-whitelist, dan selalu membersihkan field `apiKey`.

---

## Struktur & Dokumentasi Developer

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Peta kode, skema `localStorage` & SQLite, kontrak API, strategi optimasi token, dan catatan kompatibilitas Safari.
- [DEPLOY.md](./DEPLOY.md) — Panduan lengkap deployment homelab/VPS (Docker Compose, PM2, systemd, Caddy, Nginx, Cloudflare Tunnel).
- [AGENTS.md](./AGENTS.md) — Aturan coding (React 19 ESLint Compiler rules, tema Light/Dark, checklist verifikasi).

### Perintah Verifikasi

```bash
npx tsc --noEmit   # Cek tipe TypeScript
npm run lint       # ESLint (React 19 + Next.js 16.5 rules)
npm run build      # Build produksi
```

---

## Kontribusi

Pull Request, laporan bug, maupun penambahan bank soal di `src/lib/packs/` sangat terbuka. Pastikan `npx tsc --noEmit`, `npm run lint`, dan `npm run build` lolos sebelum mengajukan PR.
