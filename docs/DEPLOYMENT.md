# GitHub Pages deployment — 15 December 2026

The primary review site is now **https://carlperez.independentliteraryagent.net/**, published with approval on 17 December 2026. See [custom-domain deployment and verification](HOSTINGER-DEPLOYMENT.md). This document records the separate GitHub Pages preview.

**Live preview: https://jay-rtl.github.io/Carl/**

Repository: https://github.com/jay-rtl/Carl

Latest update (16 December 2026): larger bold navigation text is deployed at commit `188d39c7f30e8755794b1e0fe4cfd8c5248edf6e`. See [navigation font verification](NAV-FONT-AUDIT.md). The [masthead refinement](MASTHEAD-AUDIT.md) and [initial logo update audit](LOGO-AUDIT.md) record preceding versions.

Initial publication commit: `ab85222a1159c03c80916ba5cf380df5ba26d51e`.

GitHub build and deployment both completed successfully: [workflow run](https://github.com/jay-rtl/Carl/actions/runs/49391876940). Publication was explicitly authorized by the user.

## 1. Implemented

- Uploaded the complete source and optimized public assets to `jay-rtl/Carl`.
- Enabled HTTPS GitHub Pages with automated publication of application changes on `main`.
- Added the official Astro/GitHub deployment workflow on Node 24.
- Built for `/Carl/`, including mounted navigation, images, source sets, scripts, active navigation state, canonical URLs, and social-image URLs. Local development continues to use `/`.
- Kept the review preview `noindex, nofollow`. Indexing requires a separate explicit `PUBLIC_INDEXABLE=true` configuration.
- Excluded private environment files, dependencies, build output, credentials, and generated screenshots from source control.

Changed areas: `.github/workflows/deploy.yml`, `astro.config.mjs`, `src/utils/site-url.ts`, shared metadata/navigation, robots/sitemap configuration, build/verification scripts, Git ignore/line-ending configuration, and deployment documentation.

## 2. Design review

The existing visual design was preserved. Live desktop and mobile homepage screenshots were inspected. Representative Home, CAA, Books, adaptations, and Contact layouts were checked at 1440, 768, and 390 CSS pixels. The CAA animations, reduced-motion fallback, and sticky header were also checked on the hosted site.

## 3. Audit matrix

| Category / scope | Status | Evidence and limits |
| --- | --- | --- |
| Functionality — published preview | PASS | All 36 deployed HTML routes returned HTTP 200. Browser checks passed for mobile navigation/Escape, film search/detail navigation, and local inquiry drafting. Missing routes returned the custom HTTP 404. No runtime or failed-resource errors were observed in the browser checks. |
| Functionality — real email delivery | NOT TESTED | No live submission service or confirmed address has been configured. The form continues to prepare drafts only and states this clearly. |
| SEO — preview configuration | PASS | Deployed pages have correctly mounted canonical/social URLs and noindex directives. Preview robots disallows crawling and sitemap is intentionally empty. All 1,866 local references were checked against the emitted artifact; representative assets also loaded in the live browser. |
| SEO — indexed business launch | NOT TESTED | Indexing remains disabled by design. Search-console submission, real custom-domain setup, and search indexing are outside this preview deployment. |
| Responsive/Visual | PASS | No horizontal overflow in the five representative page types at 1440/768/390. Actual hosted desktop/mobile screenshots inspected. Existing typography, portrait, palette, and section layouts preserved. |
| Accessibility — automated/keyboard/motion | PASS | Axe checks on five live page types found no violations. Mobile menu and Escape passed. CAA hero entrance/parallax loaded, reduced motion reverted the transforms, and the header stayed pinned while scrolling. Live homepage Lighthouse accessibility: 100 mobile and desktop. |
| Accessibility — assistive technology and devices | NOT TESTED | No screen-reader session, physical-device test, or new Safari/Firefox review. Automated checks do not establish full WCAG conformance. |
| Security/Privacy — scoped deployment checks | PASS | HTTPS publication confirmed. Credential-pattern source scan found no matching secrets; no private environment files or build/dependency directories were tracked. GitHub credentials stayed in the existing credential manager/session memory. `npm audit` reported zero known vulnerabilities. The live inquiry check sent no submission request. |
| Security/Privacy — broader legal/security review | NOT TESTED | No penetration test or jurisdiction-specific legal certification. Existing image-rights, promotional claims, and business submission/privacy decisions remain documented review matters. |
| Performance — live homepage lab | PASS | Lighthouse performance: 99 mobile / 100 desktop; accessibility and best practices: 100 in both runs. Mobile LCP 1.801 s, CLS 0, TBT 88.5 ms. Desktop LCP 0.453 s, CLS 0.00314, TBT 0 ms. |
| Performance — field data | NOT TESTED | No real-user p75 LCP/INP/CLS data. TBT is a lab metric, not measured INP. Lighthouse flags remaining host-cache, image-byte, and render-blocking optimization opportunities. |
| Code/Regression | PASS | Local type checks reported zero errors/warnings/hints. The GitHub Actions build and deployment succeeded. The same deployment smoke checks passed against both the local mounted artifact and the hosted site. |

## 4. Tests run

Local checks used Windows, Node 24.18.0, and installed headless Chrome 158. CI used GitHub's Ubuntu runner and Node 24 through the official Astro action.

- `npm run build:github-pages` with `DEPLOY_OUT_DIR=.deploy/dist` — 36-page deployment artifact generated.
- `node scripts/verify-deployment.mjs --local` — 36 pages, 1,866 mounted references, five accessibility page types, three widths, search, draft, menu, and 404 checks passed.
- `npm run check` — zero errors, warnings, or hints.
- `npm audit` — zero known vulnerabilities.
- `git diff --cached --check` — passed before the source commit.
- `git push -u origin main` — source published successfully and triggered the deployment workflow.
- GitHub Actions run `49391876940` — build and deploy jobs both succeeded.
- `node scripts/verify-deployment.mjs` — the same smoke checks passed on `https://jay-rtl.github.io/Carl/`, with no runtime/resource errors.
- Ad hoc live Playwright motion check — CAA entrance/parallax, reduced-motion cleanup, and sticky positioning passed.
- `npm run audit:performance -- https://jay-rtl.github.io/Carl/` — live homepage mobile/desktop Lighthouse reports generated. Summary: `performance-https---jay-rtl-github-io-Carl-summary.json`.
- Live desktop/mobile screenshots inspected. Generated full reports and screenshots remain local rather than increasing repository size.

Mobile Lighthouse used 412×823 emulation, approximately 1.6 Mbps configured throughput, and 4× simulated CPU slowdown. Desktop used 1440×900, 10 Mbps configured throughput, 40 ms configured RTT, and 1× CPU. SEO scores are 66 because the preview intentionally blocks indexing. These are lab measurements, not field guarantees.

## 5. Outstanding items

The inquiry form remains draft-only. A monitored address and approved delivery/submission process would be needed for actual inquiries. Broader browser/device, assistive-technology, field-performance, and business/legal checks remain as described above. There are no known unresolved defects in the executed preview checks.

## 6. Launch readiness

**READY FOR REVIEW — deployed.** The public HTTPS review preview is working. This does not declare an indexed business launch or real inquiry delivery complete.

## 7. Next action

Review https://jay-rtl.github.io/Carl/. Future application changes pushed to `main` publish automatically; documentation-only changes do not trigger another deployment.
