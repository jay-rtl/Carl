# Custom-domain deployment — 17 December 2026

Target: **https://carlperez.independentliteraryagent.net/**

Status: **READY FOR REVIEW — PUBLISHED**. After the user's explicit “Yes”, the prepared review release replaced the **Coming soon** page at the approved domain. Publication completed on 17 December 2026 (Singapore time). Search indexing remains disabled as approved. The original site is retained outside the public root and in a verified local backup.

## 1. Implemented

- `scripts/build-hostinger.mjs` builds the existing site for the approved HTTPS domain at `/`, with matching canonical/social URLs and no GitHub Pages path prefixes. The normal GitHub Pages build is preserved.
- The default build retains the existing noindex review policy. `--indexable` is an explicit, separate launch option; its generated sitemap was tested locally but that variant was not uploaded.
- `config/hostinger.htaccess` selects the static homepage and custom 404, disables inherited WordPress rewriting, prevents stale HTML caching, and adds scoped response headers. The parent directory's WordPress/cache configuration was inspected without modification.
- Generalized `scripts/verify-deployment.mjs` with optional artifact/domain/report/indexing configuration while retaining its GitHub Pages defaults.
- Created a 5,932,591-byte ZIP containing 99 public files, plus a SHA-256 manifest and release metadata. Source, dependencies, environment files and credentials are excluded. Build output remains in ignored `.deploy/hostinger/`.
- Verified the supplied SSH host fingerprint, configured a dedicated SSH key outside the repository, and authenticated after the user added its public key. The private key is restricted to the current Windows account.
- Backed up the original document root outside the public directory. Uploaded and extracted the review release into a private staging directory, verified all 99 remote file checksums, and prepared guarded promotion/rollback scripts. Remote shell syntax checks passed. The original `default.php` checksum was unchanged after preparation.
- Promoted the release using the guarded server script after approval. All 99 published files matched their SHA-256 manifest afterward; the original site's retained page checksum also matched. Published directory/file permissions are 755/644.
- Verified actual HTTP-to-HTTPS redirection, homepage/detail routes, custom HTTP 404, response headers, HTML revalidation and compressed CSS. The parent WordPress site and DNS settings were not changed.
- Updated verification readiness to wait through the normal Hostinger browser check and for the actual website's stylesheet. Recognized Hostinger challenge responses are recorded separately; other HTTP/resource/runtime failures still fail verification. No hosting security setting was disabled.

Release: `carlperez-20261216200607` (identifier uses UTC).

ZIP SHA-256: `b2e7bc239bde930bb392c4f5f28b3093573f60e3863211e7fc66a740d2f7d643`.

Connection details, exact server paths and operational scripts are retained only in the ignored local deployment directory and private server staging directory.

## 2. Design review

No page design or website copy was changed. Actual hosted desktop/mobile screenshots were inspected. The approved navy masthead, supplied logo/portrait, ivory navigation, larger bold menu labels, typography and existing animations are preserved. Representative layouts passed at 1440, 768 and 390px. Hosted homepage reveals, CAA parallax, reduced-motion fallback, sticky positioning and keyboard-operated mobile navigation were also exercised.

## 3. Audit matrix

| Category / scope | Status | Evidence and limits |
| --- | --- | --- |
| Functionality — prepared artifacts | PASS | Both review and indexable variants passed verification of 36 HTML pages, 1,938 local references, film search/detail navigation, local inquiry drafting, mobile Menu/Escape and custom 404. The existing GitHub Pages artifact also passed the generalized verifier. |
| Functionality — published review site | PASS | All 36 hosted HTML pages returned 200. Film search/detail navigation, synthetic draft preparation without transmission, mobile Menu/Escape and custom 404 passed. All 99 published file hashes matched. |
| SEO — build configuration | PASS | Root-path URLs and approved-domain canonicals/social URLs checked; no GitHub hostname or `/Carl/` prefixes remain in emitted HTML. Review output disallows indexing and has an empty sitemap. Opt-in indexable output has 35 canonical sitemap URLs; its custom 404 remains noindex. |
| SEO — actual hosted review configuration | PASS | Hosted canonicals and noindex policy passed on all 36 HTML pages; robots remains disallowing. HTTP redirects to HTTPS. The review sitemap remains empty. |
| SEO — public search indexing | NOT APPLICABLE | Indexing was deliberately kept disabled for this review publication. A separate indexing decision is still required. |
| Responsive/Visual | PASS | Actual hosted desktop/mobile screenshots inspected; five representative page types checked at 1440/768/390px. Hosted motion and sticky/menu checks passed. |
| Accessibility — scoped automated/menu checks | PASS | Five hosted page types passed Axe scans after the actual document/styles loaded. Explicit focus → Enter → Tab → Escape mobile navigation, homepage reveals, CAA parallax and reduced-motion reversal passed. This is not a conformance certification. |
| Accessibility — assistive technology/device coverage | NOT TESTED | No new screen reader, Safari or physical-device session was performed. |
| Security/Privacy — preparation | PASS | Host fingerprint matched the supplied screenshot; strict host-key checking and key authentication used. Private key, backups and staged release remain outside the public root/source repository. Remote checksums match. `npm audit` found zero known vulnerabilities. Synthetic inquiry generated no submission request. No tracking/backend was added. |
| Security/Privacy — actual HTTP server directives | PASS | Hosted responses include nosniff and strict-origin-when-cross-origin; HTML is no-cache. `.htaccess`, `.env` and `.git/config` returned 403; private deployment metadata path returned 404. Permissions, backup retention and published checksums verified. This is not a privacy-law certification or comprehensive server audit. |
| Performance — local artifact lab measurements | PASS | Lighthouse performance 98 mobile / 100 desktop; accessibility and best practices 100 in both modes. Mobile LCP 2.481s, TBT 26ms, CLS 0; desktop LCP 0.426s, TBT 0ms, CLS 0.004. Loopback static server, installed Windows headless Chrome, simulated mobile/desktop settings. |
| Performance — hosting delivery configuration | PASS | Actual HTML responses revalidate with no-cache; CSS was served with gzip and a public cache lifetime. |
| Performance — hosted Lighthouse/field data | NOT TESTED | No hosted Lighthouse or real-user Core Web Vitals measurement was completed. Local preflight measurements do not represent the hosting browser-check delay or CDN conditions; existing unused CSS/JS and image-delivery opportunities remain in the lab report. |
| Code/Regression | PASS | Astro check reported zero errors/warnings/hints. Both custom-domain builds produced 36 pages. GitHub Pages/default verifier and final hosted verifier passed. Formatting/diff and build guard checks passed. Final hosted verification observed no application runtime/resource errors; one normal hosting browser check was recorded separately. |

## 4. Tests run

Environment: Windows, local Node/Astro tooling and installed headless Chrome; authenticated OpenSSH inspection/staging on the supplied hosting account.

- `npm run check`: zero diagnostics.
- `node scripts/build-hostinger.mjs`: review build, 36 pages, 99 files, ZIP and checksum manifest.
- `node scripts/build-hostinger.mjs --indexable` with `HOSTINGER_RELEASE_DIR=.deploy/hostinger-indexable-check`: separate local-only indexed-build verification.
- `node scripts/verify-deployment.mjs --local`: existing GitHub Pages artifact passed.
- Same verifier with `DEPLOY_VERIFY_ROOT=.deploy/hostinger/site`, `DEPLOY_VERIFY_SITE=https://carlperez.independentliteraryagent.net/`, `DEPLOY_VERIFY_REPORT_DIR=.deploy/hostinger`: prepared review artifact passed.
- Same verifier with the indexable-check artifact/report directory and `DEPLOY_VERIFY_INDEXABLE=true`: passed.
- One-off Node assertions: correct sitemap counts (0/35), approved-domain social URLs, and rejection of unknown options/output paths outside `.deploy/`.
- `npm run format:check`, `git diff --check`, `npm audit`: passed; zero known dependency vulnerabilities.
- Existing `scripts/performance.mjs` run against an ephemeral loopback server serving the exact prepared artifact. Summary stored privately at `.deploy/hostinger/performance-summary.json`; lab figures above.
- OpenSSH with pinned host-key checking: actual document root inspected, backups listed/checksummed and the original page extracted from the local backup matched. Promotion script executed after approval; 99 published hashes and retained original page matched. Rollback script passed `sh -n` but was not executed.
- Final hosted `node scripts/verify-deployment.mjs` with custom-domain variables: 36 HTML pages, 1,938 artifact references, five hosted Axe scans, responsive checks, search, draft-only inquiry, menu/Escape, custom 404 and noindex checks passed. Report: `.deploy/hostinger/live-verification.json`.
- Initial unsynchronized browser probes encountered the hosting interstitial and transient pre-stylesheet target-size findings. The verifier now waits for the real title, network readiness and sticky header CSS before measuring. Final hosted scans passed; the known hosting challenge is reported rather than mistaken for website content.
- One-off hosted motion/keyboard checks via `node --input-type=module`, installed Chrome `159.0.8154.59`: homepage reveal, CAA parallax, reduced-motion reversal, sticky header, 14px mobile labels and focus/Enter/Tab/Escape passed with no page errors. A preliminary pointer-click-to-Tab focus assumption did not pass; the final check used the explicit keyboard sequence already present in the repository's tests.
- `curl.exe`/Node fetch checks: HTTPS homepage and About HTTP 200, HTTP redirects with 301, missing route returns the custom 404, actual security/cache headers present, CSS gzip, sensitive paths denied. DNS resolves through hosting CDN; no DNS change was made.

## 5. Outstanding items

The public review site is deployed and its scoped checks passed. Hostinger may show its normal browser-check screen before the site loads; that check was allowed to finish normally and its security configuration was not weakened. The existing form remains draft-only and indexing remains disabled. Hosted field performance, Safari/physical devices/screen readers and a comprehensive server/legal audit were not performed. Existing final-content/image-rights/contact-process decisions remain relevant before an indexed business launch.

## 6. Launch readiness

**READY FOR REVIEW** — the approved review site is published on the custom domain, scoped post-deployment checks passed, and rollback material is retained. This is not a claim of readiness for an indexed business launch.

## 7. Next action

Review https://carlperez.independentliteraryagent.net/ on the client's own devices. Separately confirm the contact/submission process and indexing decision before an indexed business launch.
