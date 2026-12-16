# Deployment Guide (Homelab & Self-Hosted)

## 1. Prerequisites

- **Node.js `22.13+` / `24`** (tested on Node `v24.13.0` / npm `11.6.2`; built-in `node:sqlite` requires Node 22.13+ unflagged or 22.5+ with `--experimental-sqlite`)
- **HTTPS Reverse Proxy** (Cloudflare Tunnel, Caddy, Nginx, or Tailscale Serve) — **required for iOS Safari / mobile microphone access** in the Speaking module (`localhost` works over HTTP, remote LAN IPs require HTTPS for `getUserMedia` / `SpeechRecognition` on Safari).

## 2. Environment Configuration

Copy `.env.example` to `.env.local` on your homelab server:

```env
AI_BASE_URL=https://api.nusagate.com/v1
AI_API_KEY=sk-your-nusagate-key
APP_PASSCODE=choose-a-strong-passcode-12plus-chars
# Optional: custom SQLite file location (defaults to ./data/ielts.db)
# SQLITE_DB_PATH=/var/lib/ielts-studio/ielts.db
```

Notes:
- Both `AI_API_KEY` and `APP_PASSCODE` must be set to enable **Server-Side AI Mode**. If either is missing, users must supply their own key in the browser Settings modal.
- Do **not** commit `.env.local` (`.gitignore` already excludes `.env*`).
- Set a spending limit on your API key inside the NusaGate dashboard as a secondary safeguard.

## 3. Build & Run

### Option A: Docker Compose (Recommended for Homelab)

`Dockerfile` uses `node:22-slim` (built-in `node:sqlite`) and mounts persistent SQLite data at `/app/data`:

```bash
cp .env.example .env.local
# Edit .env.local with AI_API_KEY and APP_PASSCODE
docker compose up -d --build
```

Default port is `3006:3000` (override via `APP_PORT`) and SQLite host volume is `./data` (override via `IELTS_DATA_DIR`, e.g. `/path/to/homelab/data/ielts-studio`).

### Option B: Bare-Metal Node

```bash
npm ci
npm run build
npx next start -H 0.0.0.0 -p 3000
```

Or using `package.json` scripts:

```bash
npm run start -- -H 0.0.0.0 -p 3000
```

## 4. Process Manager Examples

### Option A: PM2
```bash
npm run build
pm2 start npm --name "ielts-studio" -- run start -- -H 0.0.0.0 -p 3000
pm2 save
```

### Option B: systemd (`/etc/systemd/system/ielts-studio.service`)
```ini
[Unit]
Description=Edinburgh IELTS Studio
After=network.target

[Service]
Type=simple
WorkingDirectory=/path/to/ielts-web
Environment=NODE_ENV=production
ExecStart=/usr/bin/npm run start -- -H 0.0.0.0 -p 3000
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now ielts-studio
```

## 5. Reverse Proxy & HTTPS (Important for Cookies + Mic)

Pass `X-Forwarded-Proto` (`https`) so `/api/auth` sets the `; Secure` cookie flag over HTTPS while still working on plain HTTP LAN during local testing.

### Caddy (`Caddyfile`)
```caddy
ielts.yourdomain.com {
  reverse_proxy 127.0.0.1:3000
}
```
*(Caddy sets `X-Forwarded-Proto: https` automatically and provisions TLS.)*

### Nginx
```nginx
server {
  listen 443 ssl http2;
  server_name ielts.yourdomain.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

### Cloudflare Tunnel
Point your tunnel hostname `https://ielts.yourdomain.com` to `http://127.0.0.1:3000`. `/api/auth` checks `cf-connecting-ip` for per-IP brute-force protection (`5` wrong passcode attempts → `5` minute lockout).

## 6. Post-Deploy Verification

1. Open `https://ielts.yourdomain.com` on desktop & iPhone Safari.
2. Step through the **Setup Wizard**: enter `APP_PASSCODE` in Step 3 and test **British Audio** in Step 4.
3. Verify `GET /api/auth` returns `"unlocked":true` and `"syncAuthorized":true` after unlocking.
4. Progress (`history`, `vocab`, `mistakes`, `qstats`, `savedTests`, settings without `apiKey`) syncs automatically to `data/ielts.db` across devices once unlocked; back up `data/ielts.db` or use **Backup JSON** inside **Settings** periodically.
