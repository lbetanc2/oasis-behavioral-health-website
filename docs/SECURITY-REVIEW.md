# Sanitization and security review

Date: December 29, 2026. Scope: the separate portfolio artifact only.

## What was excluded

- All production environment files, backend integrations, deployment configuration, database migrations/schema, original Git history and Lovable internal plans.
- Patient portal and virtual-room destinations, real provider records, production contact/delivery details, private messages, analytics records, and inquiry submissions.
- Client photo and logo asset pointers; local synthetic graphic used in the demo. Public homepage screenshots are retained for approved portfolio presentation.
- Production contact form replaced by a non-submitting demonstration. No form accepts personal data. No runtime account, database or email service is connected.
- No credential or data store was accessed. The live website was opened only to capture public homepage screenshots in both languages.

## Verification results

| Check | Result |
| --- | --- |
| TypeScript compiler | Passed, no errors |
| Vitest | 5 tests passed (language routing, inert integrations, safe redirect, metadata, sitemap, example security headers) |
| Vite production build | Passed |
| Local preview entry smoke check | English and Spanish URLs returned the intended HTML, with noindex metadata |
| Dependency vulnerability audit | npm audit reported 0 known vulnerabilities, all severity levels |
| Local static code and secret scan | No findings from targeted checks for secrets, private keys, credentialed database URLs, live integration references, unsafe HTML insertion, dynamic execution and storage/network sinks |

The supplied `scripts/scan.py` is a reproducible, targeted local check, not a comprehensive SAST engine or penetration test. No source was sent to a third-party security scanner. npm audit used public dependency names/versions, not client source. Browser rendering of the local build could not be verified in the remote preview environment; the build, tests and HTTP entry-point smoke checks were verified. The original public English and Spanish pages were verified visually.

Run review checks locally:

```sh
npm ci
npm run typecheck
npm test
npm run build
npm audit
python3 scripts/scan.py
```

No live site settings have been changed. These results apply only to this isolated copy at the date of review. They do not certify the production site, establish compliance, or guarantee absence of vulnerabilities. The owner and client authorized this sanitized copy for public portfolio presentation; the private review history was not included.
