# Sticky header update — 15 December 2026

## 1. Implemented

Updated `src/styles/global.css` so the complete shared header stays at the top of the viewport while scrolling. Added desktop/mobile anchor offsets and a height-limited, scrollable mobile dropdown for short screens. No JavaScript or dependencies were added.

## 2. Design review

The existing ivory background, typography, borders, and navigation remain. The masthead and navigation stay together on desktop; the compact masthead stays visible on mobile. Scrolled desktop/mobile screenshots were inspected. Anchor destinations remain below the header rather than being obscured.

## 3. Audit matrix

| Category / scope | Status | Evidence |
| --- | --- | --- |
| Functionality — sticky header and navigation | PASS | Header top stayed at 0 after scrolling 1,200 px. Section anchors landed below it. Mobile menu opened while scrolled and closed on Escape. |
| SEO | NOT APPLICABLE | CSS-only behavior change; metadata, routes, indexing settings, and content are unaffected. |
| Responsive/Visual | PASS | Chrome render checks at 1440×900, 768×1024, 390×844, and 390×320. Header heights: 160 px desktop/tablet, 87 px mobile. No horizontal overflow. Last menu item remained reachable in the short viewport. Desktop/mobile screenshots inspected. |
| Accessibility — affected keyboard paths | PASS | Existing mobile navigation and no-JavaScript FAQ tests passed. Escape/focus behavior and unobscured section anchors checked. Short-screen dropdown can scroll to focused links. |
| Security/Privacy | NOT APPLICABLE | This CSS change introduces no data collection, scripts, endpoints, permissions, or dependency changes. |
| Performance | NOT TESTED | Lighthouse and field metrics were not rerun for this small CSS update. Earlier homepage measurements in the main audit precede this change. |
| Code/Regression — scoped verification | PASS | Production build: 36 pages; diagnostics: 0 errors, warnings, or hints. CSS formatting passed. Two affected existing browser tests passed. |
| Code/Regression — full suite | NOT TESTED | The full suite was not repeated; verification was scoped to the header, anchors, mobile menu, and progressive navigation. |

## 4. Tests run

Windows, installed headless Google Chrome, static production preview at `http://127.0.0.1:4322/`.

- `npx prettier --check src/styles/global.css` — passed.
- `npm run build` — passed, 36 pages, zero diagnostic errors/warnings/hints.
- `npx playwright test --grep 'mobile navigation|FAQs work' --reporter=list` — 2 passed.
- Ad hoc Playwright browser assertions — four viewport cases passed for sticky position, overflow, anchor clearance, and applicable mobile-menu behavior. Results: `sticky-header-check.json`.
- Actual scrolled screenshots: `screenshots/sticky-header-desktop.png` and `screenshots/sticky-header-mobile.png`.

## 5. Outstanding items

No known issue in the affected checks. Other browser engines and new performance measurements were not checked in this update. Existing content, contact, legal, and deployment approvals in the main audit remain unchanged.

## 6. Launch readiness

**READY FOR REVIEW.** Updated locally; not deployed.

## 7. Next action

Scroll the local preview at `http://127.0.0.1:4321/` to review the header behavior.
