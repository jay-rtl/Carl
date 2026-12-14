# Carl Perez — final delivery audit

**15 December 2026 · Local design preview · READY FOR REVIEW**

This is the original local-delivery record. The user has since authorized a public review preview, now deployed at https://jay-rtl.github.io/Carl/. See [DEPLOYMENT.md](DEPLOYMENT.md) for the current live verification. This historical report is not an accessibility, security, or legal certification.

Follow-up: the sticky-header change and its scoped verification are documented in [STICKY-HEADER-AUDIT.md](STICKY-HEADER-AUDIT.md). Performance measurements below precede that CSS update.

Latest update: [CAA-CLEANUP-AUDIT.md](CAA-CLEANUP-AUDIT.md) documents the CAA redesign and site-wide notice cleanup, including 30 passing browser tests. Statements below about visible demo labels and a placeholder contact address describe the original delivery; those labels/address have since been removed.

## 1. Implemented

- Astro 7, TypeScript, Tailwind CSS 4, GSAP, and ScrollTrigger, with reusable components and formatted source.
- The exact 10 header labels in the requested order, each on its own route.
- Six original reading-detail pages, six original editorial articles, 12 individual adaptation pages, privacy/site notes, and a custom 404: **36 generated HTML pages**.
- Original CP monogram, typography, cover artwork, ivory/charcoal/gold design tokens, cinematic photography, and editorial layouts.
- The supplied portrait on Home, About, and Contact; the supplied promotional event visual on Home and Books, with its complete composition visible.
- Book and journal search/category filters; adaptation search, seven genre filters, combined filtering, counts, empty states, and reset behavior.
- Native photo-viewer dialog with previous/next controls, arrow keys, Escape, focus containment, and focus restoration.
- Inquiry validation, inline errors, a safe text preview, draft download, editing, and page-exit clearing. No transmission or persistence.
- Responsive menus, keyboard focus styles, progressive reading/navigation/FAQ behavior, reduced-motion fallbacks, and locally hosted media/fonts.
- Unique metadata, conditional production canonicals/social URLs, preview noindex/robots protection, sitemap generation, and a noindex error page.

Main areas: `src/pages/`, `src/components/`, `src/data/site.ts`, `src/layouts/Layout.astro`, `src/styles/global.css`, `src/scripts/site.ts`, `public/`, `tests/`, and `scripts/`.

The reference review inventoried 22 routes: 10 main pages, six book details, and six journal details. It identified the 12-film searchable/filterable gallery, external trailer/source links, native submission FAQs, photo-enlargement links, and email-draft inquiry journey. See `reference-inventory.json`. The new site retains those page types and adds individual adaptation details, using original written content and a distinct visual identity.

## 2. Design review

**Concept:** Ink and light — a personal literary practice presented with the care and pacing of an editorial magazine.

Cormorant Garamond and DM Sans pair a literary voice with direct navigation and readable interface text. Warm ivory, charcoal, and restrained champagne accents connect the portrait, reading shelf, film treatments, and contact experience. The custom CP monogram and original typographic book covers provide the two principal brand details.

Actual rendered screenshots were inspected for the homepage, primary pages, and representative book, adaptation, and article pages. Desktop and mobile screenshots cover 12 secondary page types; homepage captures include desktop, tablet, mobile, and individual sections. Desktop uses asymmetric compositions; mobile deliberately stacks the portrait hero and places the inquiry form before the supporting contact profile.

Refinements made during verification: darker secondary text, improved ochre-cover contrast, increased supporting-copy sizes, tighter gallery composition, narrow-screen grid/button fixes, reduced mobile masthead spacing, corrected image descriptions, matching accessible names, a dialog focus loop, and early navigation initialization to remove a mobile layout shift. The event image retains the banner, book, and person without cropping important details.

The site avoids fabricated achievements or a client roster. The biography and proposed service language are labeled demo content. Reading recommendations and cultural adaptations are distinguished from represented projects. No CAA affiliation is implied.

## 3. Audit matrix

Statuses apply only to the stated scope.

| Category / subcheck | Status | Evidence and limits |
| --- | --- | --- |
| Functionality — local navigation and content | PASS | All 24 book/article/adaptation details opened in browser tests. All primary pages checked. Custom missing-route response returned HTTP 404. Static link/asset/anchor audit covered all 36 HTML pages with zero failures. |
| Functionality — galleries and filters | PASS | Film search/category combination, no-results/reset, book author search, journal category/search/detail navigation, photo cycling/keyboard/close behavior, and submission FAQs executed. |
| Functionality — inquiry draft | PASS | Required fields, malformed email, short message, safe rendering of HTML-like input, preview focus, download contents, return to editing, and clearing after navigation/back verified. No non-GET requests or web-storage writes observed. |
| Functionality — real email delivery | NOT TESTED | No monitored address or delivery service was supplied. The placeholder preview intentionally prepares drafts only. Optional configured mail-app handoff has not been tested with an actual client address/application. |
| Functionality — external destinations | PASS | 40 linked book, official-film, trailer, and CAA URLs returned HTTP 200. Source titles checked where available. Results are in `external-links.json`; previously successful responses were retained during the final incremental check. |
| Functionality — protected source and playback | NOT TESTED | Unsplash's license endpoint returned an automated-request challenge (401), although its license text was retrieved separately through the research browser. Actual video playback, regional restrictions, outbound purchasing, and external site flows were not executed. |
| SEO — local prelaunch configuration | PASS | Unique titles and descriptions on all 36 pages; semantic main headings reviewed; metadata/social fields present. All tested pages are noindex, robots disallows crawling, sitemap is empty, and no production canonical is guessed. Error page remains noindex. |
| SEO — production verification | NOT TESTED | No approved domain or deployed host. Absolute canonical/social rendering with that domain, production sitemap/indexability, external structured-data validation, social previews, and search-console verification remain. |
| Responsive/Visual — local rendering | PASS | 14 representative routes checked for overflow at 320, 390, 768, and 1440 CSS pixels. Additional breakpoint checks on Home, Books, and Contact: 360, 414, 600, 700, 701, 900, 1024, 1100, 1280, and 1920 pixels. No horizontal overflow observed. Rendered screenshots inspected; supplied-image compositions reviewed. |
| Responsive/Visual — browser/device coverage | NOT TESTED | Safari, Firefox, physical touch devices, high-zoom browser UI, and mid-range mobile hardware were not available in this verification. Mobile/tablet results are desktop-browser emulations. |
| Accessibility — automated and keyboard paths | PASS | Axe WCAG A/AA checks on 14 representative routes found zero violations in the final run, including label/name checks. Chrome keyboard actions verified mobile menu, Escape, FAQ expansion, dialog focus loop/restoration, inquiry error focus, and preview focus. Reduced motion tested at desktop/mobile sizes and when the preference changes. Homepage Lighthouse accessibility: 100 mobile and desktop. |
| Accessibility — broader human verification | NOT TESTED | No assistive-technology user test, screen-reader session, or native 200% text/zoom audit was performed. The automated results and screenshot review do not establish full WCAG conformance. |
| Security/Privacy — static preview | PASS | `npm audit`: zero known vulnerabilities. Scoped patched-selector dependency verified with an SVGO style-optimization smoke check. Source scan found no secrets, form fetch calls, or browser-storage usage. HTML-like inquiry text stayed literal. Homepage requested only same-origin resources. No analytics, tracking pixels, third-party embeds, uploads, or submission endpoint. |
| Security/Privacy — authentication, database, payments | NOT APPLICABLE | This static editorial preview has no login, protected records, database, checkout, upload handling, or state-changing server API. |
| Security/Privacy — production and legal | NOT TESTED | Hosting/TLS/security headers, production abuse controls, submission access/retention, operating jurisdiction, legal notices, client asset rights, and event/promotional claims await the client's decisions and appropriate review. |
| Performance — local production lab | PASS | Latest homepage Lighthouse: performance 99 mobile / 100 desktop. Mobile LCP 1.955 s, CLS 0, TBT 26.5 ms. Desktop LCP 0.432 s, CLS 0.003, TBT 0 ms. Images use local responsive WebP sources, real dimensions, and below-fold lazy loading. Core fonts are preloaded locally; animation imports are skipped for reduced motion. |
| Performance — field experience and other pages | NOT TESTED | No real-user p75 LCP/INP/CLS or production-network measurements. Lighthouse measured the homepage only, with simulated throttling; TBT is not INP. Other routes were reviewed for asset use and runtime behavior but not individually benchmarked. |
| Code/Regression — source and production build | PASS | Final Astro diagnostics: zero errors, warnings, or hints; 36 pages generated. Formatting check passed. All 26 Playwright tests passed. Tested route checks observed no console/runtime errors or failed local resource responses. |

## 4. Tests run and environment

Windows, PowerShell, Node **24.18.0**, npm **11.16.0**, installed headless Google Chrome **158**, and installed Microsoft Edge for a separate smoke test. Browser checks used the static production preview at `http://127.0.0.1:4322/`.

| Exact command/tool | Observed result |
| --- | --- |
| `npm run build` | Astro check: 0 errors, 0 warnings, 0 hints. Static build: 36 HTML pages. |
| `npm run format:check` | All matched source, test, script, and configuration files passed Prettier. |
| `npm run audit:links` | 36 HTML pages; zero missing local links, assets, anchors, metadata, or duplicate titles. |
| `npm test` | **26 passed**, 30.3 seconds in the final run. Detailed machine report: `test-results.json`. |
| `npm audit` | Zero known vulnerabilities reported for the installed dependency graph. |
| `node scripts/svg-smoke.mjs` | SVG stylesheet parsing and optimization passed with the patched dependency. |
| `node scripts/check-external.mjs` | 40 current outbound destinations returned 200; Unsplash license challenged automated access. |
| `node scripts/visual-review.mjs` + image viewer | Rendered primary/detail page types, homepage sections, and desktop/tablet/mobile captures generated and visually reviewed. See `screenshots/`. |
| `npm run audit:performance` | Lighthouse 13.8 against the static production homepage. JSON and HTML reports saved for both mobile and desktop. |

Lighthouse mobile uses a 412 × 823 CSS-pixel emulation with 4× simulated CPU slowdown and approximately 1.6 Mbps configured throughput. Desktop uses 1440 × 900, 1× CPU, 40 ms configured RTT, and 10 Mbps configured throughput. These are local lab results; scores can vary. The preview's deliberate noindex directive produces a **66 SEO score** in both runs. That is an expected prelaunch restriction, not a production SEO result.

Lighthouse also suggests minor image-byte savings, shorter dependency chains, and reducing render-blocking CSS. Those are remaining optimizations, without an observed failure of the measured LCP/CLS targets.

## 5. Outstanding items

1. Review and approve the design before any deployment.
2. Replace/approve fictional biography, literary interests, service positioning, availability, submission categories, and editorial content. No real credentials or represented titles have been asserted.
3. Confirm the publication rights for both supplied images, any relationship to the promoted book, event participation/claims, and the printed QR-code destination. The current caption explicitly marks the promotional claims unverified.
4. Confirm a real monitored contact address, actual submission process, any response policy, and commercial terms. The preview currently sends nothing.
5. Confirm the business's jurisdiction, host, responsible contact, data destination/access/retention, and professionally reviewed privacy/legal notices before live collection.
6. Set the approved production domain, configure deployment security settings, and execute the production-only checks above after separate launch authorization.
7. Complete Safari/Firefox, physical-device, screen-reader, native zoom, and actual email/video-playback checks as appropriate to the supported environment.

There are no known unresolved defects in the executed local checks. Essential production configuration and client approvals remain outstanding.

## 6. Launch readiness

**READY FOR REVIEW.** Code and the local preview are provided. The site is not declared ready for launch, and it has not been deployed or pushed to a protected branch.

## 7. Next action

Review the local design at **http://127.0.0.1:4321/**, especially the Home portrait, complete event spotlight, Books, adaptation details, and mobile inquiry flow. Provide design feedback or approval before launch preparation.
