<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Maintainer Notes (Edinburgh IELTS Studio)

- Read `ARCHITECTURE.md` and `DEPLOY.md` before modifying routes, `localStorage` schemas, AI prompts, or theme CSS.
- **React 19 ESLint rules**: `npm run lint` enforces `react-hooks/set-state-in-effect` and `react-hooks/immutability`. Load `localStorage` / browser-only state asynchronously (`setTimeout(..., 0)` inside `useEffect`), and avoid mutating variables inside JSX `.map()` callbacks.
- **Theme default**: Light mode (`data-theme="light"` on `<html>` in `src/app/layout.tsx` and `'light'` default in `src/lib/storage.ts`). Any new UI colors must remain readable under both `:root` (dark) and `[data-theme="light"]` rules in `src/app/globals.css`.
- **Security**: Never bypass `validateUpstreamUrl` in `src/lib/server-auth.ts`, never expose `process.env.AI_API_KEY` or `process.env.APP_PASSCODE` to client components, and keep `exportAllData()` stripping `apiKey`.
- **Required verification before completing changes**:
  ```powershell
  npx tsc --noEmit
  npm run lint
  npm run build
  ```
