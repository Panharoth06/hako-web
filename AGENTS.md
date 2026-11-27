# AGENTS.md — Hako Landing Engineering Constitution

`hako-landing` is the official marketing, download, and documentation website for **Hako** ([`Panharoth06/hako`](https://github.com/Panharoth06/hako))—a local-first, cross-platform desktop application for monitoring and managing Docker on remote Linux servers over **SSH auto-bootstrap (`--stdio`)** or **direct mTLS (`:9443`)**.

---

## 1. Repository Layout & Toolchain

Intended layout:

```text
hako-landing/
├── public/
│   ├── brand/           # hako-symbol-hexagon-eye.svg, -white.svg, favicon, OG image
│   └── images/          # Product screenshots (hako-preview.png, light/dark captures)
├── src/
│   ├── components/      # Reusable Astro/UI primitives & interactive islands
│   ├── content/docs/    # Markdown/MDX docs (Getting Started, SSH vs mTLS, Troubleshooting)
│   ├── data/            # Installers, feature specs, GitHub Release fallback metadata
│   ├── layouts/         # BaseLayout (SEO, OG, no-FOUC theme script) & DocsLayout
│   ├── lib/             # GitHub Releases fetcher, OS detection, clipboard helpers
│   ├── pages/           # /, /docs/[...slug], /changelog
│   └── styles/          # Tailwind CSS v4 tokens matching Hako desktop
├── astro.config.mjs     # Static output (`output: 'static'`) for Vercel
├── package.json
└── AGENTS.md
```

Standardized tooling:
- **Framework:** Astro (latest stable, `output: 'static'`) + TypeScript (`strict: true`, **no `any`**).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) sharing Hako's neutral-slate design tokens.
- **Package Manager:** `pnpm` only. **Never** use `npm`, `yarn`, or `bun`.
- **Hosting:** Vercel static deployment with automatic PR preview deployments.

---

## 2. Site Scope & Content Architecture

Keep the site focused, technical, and scannable:
1. **Home (`/`):**
   - Hero with concise value proposition, primary OS-aware download/install CTA, and verified desktop preview (`hako-preview.png`).
   - **OS Install Switcher:** Tabbed installer covering **macOS** (`brew install --cask panharoth06/tap/hako`, `curl`, `.dmg`), **Windows** (`scoop bucket add` + `scoop install hako`, `.exe`/`.msi`), and **Linux** (`curl`, `.AppImage`, `.deb`, `.rpm`) with one-click copy and accurate caveats (macOS unsigned Gatekeeper note, Linux `libfuse2` note).
   - **Architecture & Core Capabilities:** SSH auto-bootstrap (`--stdio`), `< 50 MiB` RAM ceiling (`36 MiB` Go soft limit) on remote Linux servers, Compose stack management, live telemetry, logs, `xterm.js` terminal, and optional mTLS daemon mode (`:9443`).
   - **Security & Trust:** Local-first (no cloud backend or telemetry), OS Keychain secret storage, TOFU SSH `known_hosts`, pinned SHA-256 mTLS fingerprints, MIT open-source license.
2. **Docs (`/docs/*`):**
   - Getting Started (SSH & Direct mTLS), Installation & Updating (in-app updater + `brew`/`scoop`/`curl`), Troubleshooting, and Uninstalling.
3. **Changelog (`/changelog`):**
   - Rendered from `Panharoth06/hako` GitHub Releases (build-time fetch with safe static fallback if offline/rate-limited) with direct asset links and `SHA256SUMS.txt`.

---

## 3. Hard Engineering & Design Guardrails

### 3.1 Brand, Tokens & Visual Direction (Match Hako Desktop)
- **Light/Dark Theme Parity:** Mirror `hako/desktop/src/styles/tokens.css`:
  - Light: canvas `#fafafa`, surface `#ffffff`, muted `#f5f5f5`, primary text `#000000`, muted text `#525252`, border `#e5e5e5`.
  - Dark: canvas `#121417`, surface `#1b1f24`, muted `#252a31`, primary text `#f3f5f8`, muted text `#a1aab8`, border `#2e343d`.
  - Accent: monochrome primary (`#000000` / `#f3f5f8`) paired with restrained technical steel-blue (`#0369a1` light / `#38bdf8` dark) and semantic status tokens (`green`/`amber`/`red`).
- **No theme flash (FOUC):** Inline a tiny blocking `<head>` script before paint to apply `.dark` from `localStorage` or `prefers-color-scheme`.
- **Typography:** `Inter` (`@fontsource-variable/inter`) for UI/copy and `JetBrains Mono` (`@fontsource/jetbrains-mono`) for install commands, flags, versions, paths, and architecture specs. Self-host fonts (no external Google Fonts CDN calls).
- **Brand Marks:** Use `hako-symbol-hexagon-eye.svg` (or `currentColor` inline SVG) for light/dark crispness.

### 3.2 Anti-Slop & UI Discipline
- **No AI UI slop or decorative gradients:** Never use gradient text, rainbow/aurora blobs, glassmorphism blurs, or glowing neon borders. Use flat surfaces, `1px` hairline borders, and disciplined spacing.
- **No hover scale animations:** Never apply `hover:scale-*` or layout-shifting transforms to buttons, cards, badges, or nav items. Use subtle border, background, or text contrast transitions (`150ms cubic-bezier(0.2, 0, 0, 1)`).
- **No native unstyled controls:** Style interactive tabs, theme toggles, and copy buttons consistently using custom accessible primitives (or Reka/headless primitives if using an island); keep native semantics intact.
- **Minimal, technical copy:** Write like infrastructure engineers (Ghostty / OrbStack / LazyDocker tone)—short, concrete claims, zero marketing fluff.

### 3.3 Truthfulness & Live Release Data
- **Zero fabricated social proof:** Never invent user counts, star counts, company logos, testimonials, or unverified benchmarks.
- **Grounded technical facts only:** All claims about Hako (e.g. `< 50 MiB` RAM ceiling, `36 MiB` `GOMEMLIMIT`, `GOGC=50`, MIT license, Tauri 2 + Vue 3 + Rust + Go) must match `../dockview/` (`README.md`, `AGENTS.md`, `TechincalArchitecture.md`).
- **Resilient GitHub Release fetching:** Fetch `https://api.github.com/repos/Panharoth06/hako/releases` at build time with a strict timeout and committed fallback JSON (`src/data/releaseFallback.json`) so Vercel/local builds never fail if GitHub API rate-limits.

### 3.4 Performance, SEO & Accessibility
- **Minimal client JS:** Keep pages static HTML/CSS by default; ship tiny vanilla TypeScript or focused islands only for interactive OS install tabs, clipboard copy, mobile menu, and theme switching.
- **Accessibility:**
  - Keyboard-navigable tabs (Arrow keys + Home/End + `role="tablist"` / `role="tab"` / `role="tabpanel"`).
  - Visible `:focus-visible` outline (`2px solid`), logical heading hierarchy (`h1` -> `h2` -> `h3`), skip-to-content link, and `aria-live="polite"` feedback on clipboard copy.
  - Respect `prefers-reduced-motion`.
- **SEO & Metadata:** Canonical URLs, OpenGraph/Twitter meta tags, `robots.txt`, and XML sitemap (`@astrojs/sitemap`). Optimize images (WebP/AVIF/PNG dimensions specified to prevent CLS).

---

## 4. Verification Gates

Before finishing any task or committing, run:

- `pnpm astro check` (or `pnpm typecheck`)
- `pnpm lint` (ESLint + Prettier check)
- `pnpm build` (verify static `dist/` generation with zero broken links or build errors)

---

## 5. Git Workflow

- **Commit completed work cleanly:** Use conventional commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`) after passing all Verification Gates.
- **Keep commits clean:** Never commit `.env*`, `node_modules/`, `dist/`, `.vercel/`, or secrets. Ensure `.gitignore` covers build outputs and editor noise.
