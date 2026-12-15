# Logo and bold navigation update — 16 December 2026

Live preview: https://jay-rtl.github.io/Carl/

Application commit: `9f6e37c402cb19606bb7daefea195b0ab7b212be`.
The [GitHub Pages workflow](https://github.com/jay-rtl/Carl/actions/runs/49643924571) completed both build and deployment successfully. Publication follows the user's existing deployment authorization.

## 1. Implemented

- Replaced shared header and footer branding with the supplied **Carl Perez Literary Agent Logo.png**, retaining its artwork, transparency, background, and 3:1 proportions. `BrandLogo.astro` provides descriptive alternative text and explicit image dimensions.
- Created `public/images/carl-perez-logo.webp`: 900 × 300, 71,630 bytes, compared with the 2,397,624-byte original. Added reproducible optimization to `scripts/assets.mjs` and provenance to `docs/image-sources.json`.
- Loaded locally hosted DM Sans 700 in `Layout.astro`; set main navigation, mobile Menu, and footer navigation to bold in `global.css`.
- Sized the logo for desktop and mobile while preserving the sticky header. Updated the existing branding assertion to verify its accessible name.

Affected areas: shared Header/Footer, new BrandLogo component, Layout font imports, global styles, asset processing/provenance, and the existing branding test.

## 2. Design review

The supplied gold/silver identity complements the approved ivory, charcoal, and gold design. The original artwork is used directly, without redrawing or cropping. Existing page compositions and motion remain intact. Desktop header/footer and mobile expanded-menu screenshots were visually inspected. Layout, logo proportions, loaded images, bold font weight, and sticky behavior were checked at 320, 390, 701, 768, 1024, and 1440 CSS pixels. No horizontal overflow was observed.

## 3. Audit matrix

| Category / scope | Status | Evidence and limits |
| --- | --- | --- |
| Functionality — affected UI and existing flows | PASS | All 30 existing browser tests passed, including navigation, searches, gallery, inquiry drafts, and Edge smoke checks. Hosted verification loaded all 36 HTML pages, checked mobile Menu/Escape, film search/detail navigation, inquiry draft, and custom 404. Both hosted logos loaded; all header/footer navigation links computed to font weight 700. |
| Functionality — email delivery | NOT APPLICABLE | This update changes branding and typography. The existing inquiry form prepares a local draft; no delivery service was added. |
| SEO — preview configuration | PASS | Local metadata tests passed. All 36 hosted pages retained preview noindex directives and correct canonical URLs where applicable. 1,938 emitted local references resolved against the deployment artifact; hosted representative assets loaded without errors. Robots continues to disallow indexing. |
| SEO — public search indexing | NOT APPLICABLE | This is an intentionally unindexed review preview. Lighthouse SEO 66 reflects blocked indexing. |
| Responsive/Visual | PASS | Six-width logo/header review and actual desktop/mobile screenshot inspection passed. Existing browser tests also checked representative routes at 1440/768/390/320. Hosted checks passed at 1440/768/390, plus a 320px logo/menu/sticky check. |
| Accessibility — automated, keyboard, and motion | PASS | Existing Axe scans on 14 local page types and five hosted page types reported no violations. Logo alternative text and accessible home-link name passed. Menu keyboard/Escape/focus restoration and reduced-motion tests passed. This is scoped verification, not a conformance certification. |
| Accessibility — assistive technology/device coverage | NOT TESTED | No screen reader session or physical mobile device testing was performed. |
| Security/Privacy — change scope | PASS | No new third-party services, input handling, or data collection. Existing same-origin resource test passed; synthetic hosted inquiry drafting sent no submission. Production dependency audit found zero known vulnerabilities. This is not a comprehensive security or legal audit. |
| Performance — local production homepage | PASS | Lighthouse 13.8.0 with installed headless Chrome on Windows: mobile/desktop performance 100/100, accessibility 100/100, best practices 100/100. Mobile LCP 1.639s, TBT 6.5ms, CLS 0; desktop LCP 0.447s, TBT 0ms, CLS 0.004. New logo is compressed and cached across both placements, with reserved dimensions. |
| Performance — field Core Web Vitals and hosted Lighthouse | NOT TESTED | These fresh Lighthouse results use the local production preview, not field data or hosted network conditions. No real-user INP data was collected. |
| Code/Regression | PASS | Both production build modes passed with zero Astro errors/warnings/hints; 36 pages built. All 30 Playwright tests, formatting, internal link/artifact audit, diff checks, and GitHub build/deploy passed. No runtime or resource errors were observed in hosted browser verification. |

## 4. Tests run

Environment: Windows, installed Chrome headless; Playwright 1.66.0; existing suite also launches Microsoft Edge for its smoke test. Local production preview used loopback ports 4322/4323. Hosted review used HTTPS GitHub Pages.

| Command / tool | Observed result |
| --- | --- |
| `npm run build` | 36 pages; zero Astro diagnostics. |
| `npm test` | 30 passed in 36.5 seconds. |
| `npm run format:check` | All matched files passed. |
| `npm audit --omit=dev` | Zero known vulnerabilities. |
| `npm run audit:links` | 36 pages, 41 external link entries, zero internal/artifact failures. This does not verify every external destination. |
| `npm run build:github-pages` with `DEPLOY_OUT_DIR=.deploy/dist` | Correct `/Carl/` preview artifact; 36 pages. |
| `node scripts/verify-deployment.mjs --local` | 36 pages, 1,938 local references, five Axe page scans, responsive checks and interaction checks passed. |
| `npm run audit:performance -- http://127.0.0.1:4323/` | Mobile and desktop Lighthouse results recorded in `performance-http---127-0-0-1-4323-summary.json`. |
| `node scripts/verify-deployment.mjs` | Same hosted route, metadata, responsive, Axe and interaction checks passed; no runtime errors. |
| One-off Playwright logo inspection via `node --input-type=module` | Both images loaded at their original ratio, all main navigation links computed to 700, six local widths passed, sticky header passed. Hosted logo/font checks plus 320px menu/Escape/focus/sticky/overflow checks passed. |
| `git diff --cached --check` | Passed before publication. |

## 5. Outstanding items

No known defect blocks review of this logo/navigation update. Lighthouse still suggests image delivery and dependency-chain improvements across the existing homepage. Browser coverage does not include Safari, physical devices, or assistive technology. Existing draft-only inquiry behavior and preview noindex policy remain as documented; a separate business launch would need confirmed inquiry delivery and final content/legal decisions.

## 6. Launch readiness

**READY FOR REVIEW** — the requested branding update is deployed and verified. This report does not certify readiness for an indexed business launch.

## 7. Next action

Review the supplied logo and bold navigation on the live preview, including the mobile menu.
