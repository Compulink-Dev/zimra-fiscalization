# Architecture Overview

## Goals
- One solution fits all tenants: Excel uploads, POS, Odoo, Sage, Palladium (MSSQL), QuickBooks.
- Multi-tenant isolation with per-tenant credentials and audit logs.
- Plans: monthly, quarterly, annually.

## Components
- Web (Next.js):
  - Tenant auth, onboarding, plan selection and billing.
  - Invoice intake: Excel upload, POS webhooks, API endpoints.
  - Job queue orchestration, status dashboards, retries, error handling.
- Desktop Gateway (Electron):
  - Secure config store for tenant/site keys.
  - Connectors:
    - MSSQL (Palladium): poll changes (CDC or timestamp), transform, queue.
    - Local file watcher for Excel/CSV drops.
  - Reliable delivery to cloud API with local queue/offline cache.
- ZIMRA API SDK (packages/sdk, future):
  - Auth, request signing, endpoints, response validation, rate limiting.

## Data Flow
1. Source (POS/ERP/Excel) -> Intake (web endpoints or desktop gateway) -> Normalization -> Validation.
2. Fiscalization call -> Persist results (fiscal signature/receipt) -> Callbacks/Webhooks -> Audit log.

## Multi-tenancy
- Tenants table with plans and quotas.
- Logical isolation by tenant_id across data, queues, and logs.
- Per-tenant API credentials and encryption at rest.

## Subscription Plans
- Plans: monthly, quarterly, annually.
- Web app integrates billing provider (e.g., Stripe) or offline invoicing as needed.

## Security
- Desktop: encrypted config, signed updates, least-privileged DB access.
- Cloud: JWT/OAuth for tenants, rotate credentials, strict audit trails.
