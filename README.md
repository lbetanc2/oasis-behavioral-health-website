# Oasis Behavioral Health | Website Engineering Portfolio

**Luis Betancourt** · Freelance website developer · December 2026  
[Visit the production website](https://www.oasisbehavioralnc.com/) · **Public portfolio snapshot**

A paid client project for a behavioral-health practice in Monroe, North Carolina. I designed, developed, and deployed the bilingual website with Lovable, replacing the previous Wix-based site and improving the experience for English- and Spanish-speaking visitors.

This is a curated, independently runnable, sanitized source snapshot. It is **not** the production repository, is not connected to Lovable or any live services, and must not be used to deliver healthcare services. The client approved public sharing of this sanitized portfolio snapshot.

## Production screenshots

Public English and Spanish homepages, captured December 29, 2026. The images show live public marketing pages; no clinical records or submitted inquiries were accessed.

| English homepage | Spanish homepage |
| --- | --- |
| ![English homepage](docs/screenshots/home-en.jpg) | ![Spanish homepage](docs/screenshots/home-es.jpg) |

## Engineering highlights

| Area | Project contributions |
| --- | --- |
| Frontend engineering | React and TypeScript components, responsive layouts, Tailwind CSS design tokens, reusable navigation and page sections |
| Internationalization | English/Spanish route pairs, localized navigation, language switching and bilingual accessibility labels |
| SEO and migration | Canonical URLs, language alternates, per-page metadata, sitemap generation, redirects from legacy URLs and structured business data |
| Security and privacy | HTTPS, security-header review, Content Security Policy rollout, anti-framing, and clear separation of public information from patient communication |
| Production deployment | Migrated from Wix to Lovable, coordinated production-domain and DNS cutover, verified public routes, and tested key links |
| Analytics | Configured and reviewed aggregate traffic, page performance, geography, devices and referral-source reporting; no audience or clinical records included |

The public contact flow guides visitors to the appropriate office or third-party service, with privacy notices and crisis resources. The production site includes a general-business inquiry flow; this copy intentionally has no active submission or data collection. No HIPAA compliance certification or guarantee is asserted.

## Technology

Production source manifest and frontend source verified in Lovable: React 19, TypeScript, TanStack Router and Start, Tailwind CSS 4, Radix UI, shadcn/ui patterns, Lucide, Zod, Vite and Vitest. Production dependencies also include Supabase, Drizzle and Lovable email integrations; those backends and integration details are not present here.

The isolated demo retains React, TypeScript, TanStack Router, Tailwind CSS, Radix UI, Lucide, Vite and Vitest. This frontend-only artifact substitutes a safe local contact demonstration and synthetic images/records for operational integrations.

## Architecture

```mermaid
flowchart TD
  A[Browser] --> B[React + TanStack Router]
  B --> C[English / Spanish components]
  B --> D[Design system and navigation]
  B --> E[Illustrative contact options]
  C --> F[SEO and sitemap helpers]
  E --> G[Disabled - no API or data collection]
  H[Production website] -. separate deployment .-> A
```

The portfolio copy contains selected committed frontend components and reusable helpers, with adapted public-facing data and routing to operate independently. Client-specific, legal, virtual waiting-room, and service pages not suitable for a stand-alone demonstration are represented by clear placeholders. No production backend code, database schemas, forms that accept personal data, environment files, patient portal or waiting-room links, email sender configuration, operational analytics, or credentials are included. Client photos and logo source assets were replaced with a locally authored abstract illustration; the screenshots retain only the public website view.

## Local review

```sh
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

Open the loopback address printed by Vite. Do not deploy this review copy. The demo uses no runtime credentials or environment file, and its document and robots policy discourage indexing.

See [security and sanitization notes](docs/SECURITY-REVIEW.md) for the checks actually run.

## Attribution and scope

Designed, developed and deployed by Luis Betancourt using Lovable's AI-assisted development workflow. Client branding and production screenshots are displayed for portfolio purposes with permission. All rights reserved; no open-source license is granted for client material. Do not redistribute or reuse the client's content without separate authorization.
