# Navigation text size — 16 December 2026

Live preview: https://jay-rtl.github.io/Carl/

Application commit: `188d39c7f30e8755794b1e0fe4cfd8c5248edf6e`. [GitHub build/deployment succeeded](https://github.com/jay-rtl/Carl/actions/runs/49653794897).

## 1. Implemented

- `src/styles/global.css`: main navigation increases from 11px to 13px on desktop, 10px to 11px on narrower desktop/tablet layouts, and 12px to 14px in the mobile menu. Mobile Menu button increases from 11px to 12px. Bold weight remains 700.
- Reduced the compact desktop navigation gap from 12px to 6px to accommodate the larger labels without overlap. Footer typography, branding, page layouts and animation behavior are unchanged.
- `tests/site.spec.ts` and `scripts/verify-deployment.mjs`: responsive overflow assertions now use Playwright polling to allow media-query layout to finish after viewport changes. Persistent overflow still fails the assertion.

## 2. Design review

The modest type increase improves menu readability while preserving the approved dark masthead and ivory navigation. Desktop and expanded mobile screenshots were visually inspected. Main links remained within the viewport without desktop overlap at 320, 390, 700, 701, 768, 900, 1024, 1100, 1101 and 1440px. Mobile keyboard focus and Escape behavior remained usable.

## 3. Audit matrix

| Category / scope | Status | Evidence |
| --- | --- | --- |
| Functionality — affected navigation and hosted smoke checks | PASS | Four targeted existing browser tests passed, including mobile navigation, responsive breakpoints, homepage checks and Edge smoke. Hosted checks exercised Menu/Escape/focus, sticky positioning, film search/detail navigation, inquiry draft and custom 404. |
| SEO — preview configuration | PASS | All 36 hosted HTML pages returned 200 and retained preview noindex directives and expected canonical URLs where applicable. Robots policy remains unchanged; 1,938 artifact references resolved. |
| Responsive/Visual | PASS | Ten-width local inspection verified exact font sizes, bold weight, no overflow and no desktop link overlap. Actual screenshots inspected. Hosted font sizes passed at 320/390/701/1440px; representative hosted pages also checked at 1440/768/390px. |
| Accessibility — automated and navigation | PASS | Homepage Axe test and five final local/hosted Axe page scans found no violations. Keyboard menu/Escape/focus checks passed. This is scoped verification, not certification. |
| Security/Privacy — change review | PASS | Application diff changes CSS only; no new dependencies, services, collection or input handling. Hosted synthetic inquiry preparation sent no submission. |
| Performance — local production homepage | PASS | Fresh Lighthouse mobile/desktop performance 100/100, accessibility 100/100, best practices 100/100. Mobile LCP 1.588s, TBT 9ms, CLS 0; desktop LCP 0.382s, TBT 0ms, CLS 0.0025. No new image, font or script payload. |
| Code/Regression | PASS | Both production builds generated 36 pages with zero Astro diagnostics. Four targeted tests, formatting, diff checks, local/hosted verification, and GitHub build/deploy passed. Hosted checks observed no runtime/resource errors. |
| Safari, physical devices, screen readers and field Core Web Vitals | NOT TESTED | Verification used installed headless Chrome/Edge on Windows and local Lighthouse lab simulation, not these environments or field data. |

## 4. Tests run

- `npm run build`: 36 pages; zero Astro errors/warnings/hints.
- `npx playwright test --grep 'responsive breakpoints|mobile navigation opens|Microsoft Edge smoke|page, metadata, rendered layout, and accessibility: /$' --reporter=list`: four passed in 8.2s after updating resize assertions. The first run had three passes and one immediate resize assertion failure; inspection showed the browser could still expose the previous media-query state after a viewport change. Polling waits for settled layout while preserving the overflow check. No new product behavior was added to mask overflow.
- One-off Playwright checks through `node --input-type=module`: ten local widths; computed sizes/weight, desktop overlap and document overflow checks, mobile Menu/Escape/focus and screenshots. Hosted checks confirmed final sizes and sticky behavior.
- `npm run format:check` and `git diff --check`: passed.
- `npm run build:github-pages` with `DEPLOY_OUT_DIR=.deploy/dist`: passed.
- `node scripts/verify-deployment.mjs --local` and `node scripts/verify-deployment.mjs`: 36 pages, 1,938 local references, five Axe page scans, representative responsive checks, interactions, 404 and noindex policy passed; no runtime errors.
- `npm run audit:performance`: current local production mobile/desktop results recorded in `docs/performance-summary.json`. Lighthouse SEO 66 reflects intentional preview indexing restrictions. Existing image delivery and render-blocking opportunities remain documented.

## 5. Outstanding items

No known defect blocks review of the navigation text change. Safari, physical-device, screen-reader and field performance checks remain unverified. The full 30-test suite was not rerun for this small typography change; four relevant existing tests and final deployment verification were run. Existing preview indexing and draft-only inquiry policies remain in place.

## 6. Launch readiness

**READY FOR REVIEW** — the larger navigation text is deployed and checked within the scope above.

## 7. Next action

Review the slightly larger desktop navigation and mobile menu on the live preview.
