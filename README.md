# ZIMRA Fiscalization Platform (Multi-tenant)

A multi-tenant fiscalization platform to process invoices from Excel, POS, and accounting packages (Odoo, Sage, Palladium, QuickBooks) through the ZIMRA Fiscalization API.

## Apps
- Web (Next.js): Tenant onboarding, subscription management (monthly/quarterly/annually), dashboard, queue/monitoring, admin.
- Desktop Gateway (Electron): On-prem bridge for tenant systems (e.g., Palladium on MSSQL) to extract invoices and send to the fiscalization API. Supports secure config, retries, offline queue.

## Docs
- ZIMRA API docs downloaded to `docs/zimra-api.pdf`.
- See `docs/ARCHITECTURE.md` for high-level architecture and data flows.

## Tech
- Next.js (App Router), Tailwind, TypeScript
- Electron Forge (Webpack)
- Node adapters for integrations (MSSQL for Palladium, connectors for Odoo, Sage, QuickBooks)

## Monorepo
Managed with npm workspaces:
- apps/web
- apps/desktop-gateway
- packages/* (future: shared SDK for ZIMRA API, shared types)

## Next steps
- Implement shared `packages/sdk` for the ZIMRA API (auth, endpoints, request signing).
- Desktop agent: MSSQL polling and queueing; secure per-tenant config.
- Web: auth, org/tenant model, plan billing, invoice upload (Excel), POS webhook endpoints, audit logs.
