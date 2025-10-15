# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Repository layout
- apps/web: Next.js 15 (App Router) web app using Turbopack, TypeScript, ESLint.
- apps/desktop-gateway: Electron app managed with Electron Forge + Webpack.
- docs/: Architecture notes and references.

## Commands
Run these from each app’s directory.

### Web (apps/web)
- Install
```bash
npm install
```
- Develop
```bash
npm run dev
```
- Build
```bash
npm run build
```
- Start (after build)
```bash
npm start
```
- Lint
```bash
npm run lint
```

Notes
- Next.js uses Turbopack for dev/build; default port 3000.

### Desktop Gateway (apps/desktop-gateway)
- Install
```bash
npm install
```
- Run in development
```bash
npm run start
```
- Package (unpacked build)
```bash
npm run package
```
- Make installers (platform-specific artifacts)
```bash
npm run make
```
- Publish (if configured)
```bash
npm run publish
```
- Lint (placeholder only)
```bash
npm run lint
```

Notes
- Uses Electron Forge with Webpack plugin; DevTools are opened by default in main.js.

## Linting and TypeScript
- Web: ESLint configured via apps/web/eslint.config.mjs (extends next/core-web-vitals and next/typescript; ignores .next, out, build, node_modules, next-env.d.ts).
- Web TypeScript: apps/web/tsconfig.json sets strict mode, bundler module resolution, and path alias "@/*" to "./src/*".
- Desktop Gateway: No lint/type tooling configured beyond a placeholder script.

## High-level architecture (see docs/ARCHITECTURE.md)
- Goals: multi-tenant fiscalization across sources (Excel uploads, POS, Odoo, Sage/Palladium MSSQL, QuickBooks) with per-tenant isolation and plans (monthly/quarterly/annually).
- Components
  - Web (Next.js): tenant auth/onboarding/billing; intake endpoints and Excel uploads; orchestrates jobs, retries, dashboards, errors.
  - Desktop Gateway (Electron): secure local config; connectors (e.g., MSSQL poller, local file watcher); reliable delivery to cloud API with local queue/offline cache.
  - ZIMRA API SDK (planned): auth, request signing, endpoints, validation, rate limiting.
- Data flow: Source -> Intake (web or desktop) -> Normalization -> Validation -> Fiscalization call -> Persist results (signature/receipt) -> Callbacks/Webhooks -> Audit log.
- Security: desktop encrypted config and least-privileged DB access; cloud JWT/OAuth, credential rotation, audit trails.

## Implementation notes
- Web
  - Scripts: dev, build, start, lint defined in apps/web/package.json.
  - Project structure: Next App Router under apps/web/src/app/ with layout.tsx and page.tsx; global styles in globals.css.
  - next.config.ts currently minimal; adjust here for images/domains, rewrites, etc.
- Desktop Gateway
  - Entry points: webpack.main.config.js (src/main.js) and renderer config (src/renderer.js, src/preload.js, src/index.html).
  - Packaging: forge.config.js enables ASAR and makers (deb, rpm, squirrel, zip). FusesPlugin locks down runtime (e.g., OnlyLoadAppFromAsar, cookie encryption).

## Documentation
- docs/ARCHITECTURE.md is the source of truth for system goals, data flow, and component responsibilities.
- apps/web/README.md includes basic Next.js getting started instructions.
