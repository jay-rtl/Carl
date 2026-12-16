# Custom-domain deployment preparation — 17 December 2026

Target: **https://carlperez.independentliteraryagent.net/**

Status: **READY FOR REVIEW**. The verified review build is staged privately on the hosting account. Publication has not been performed; the domain still serves its original **Coming soon** page. This report distinguishes local build checks from checks that require promotion to the public document root.

## 1. Implemented

- `scripts/build-hostinger.mjs` builds the existing site for the approved HTTPS domain at `/`, with matching canonical/social URLs and no GitHub Pages path prefixes. The normal GitHub Pages build is preserved.
- The default build retains the existing noindex review policy. `--indexable` is an explicit, separate launch option; its generated sitemap was tested locally but that variant was not uploaded.
- `config/hostinger.htaccess` selects the static homepage and custom 404, disables inherited WordPress rewriting, prevents stale HTML caching, and adds scoped response headers. The parent directory's WordPress/cache configuration was inspected without modification.
- Generalized `scripts/verify-deployment.mjs` with optional artifact/domain/report/indexing configuration while retaining its GitHub Pages defaults.
- Created a 5,932,591-byte ZIP containing 99 public files, plus a SHA-256 manifest and release metadata. Source, dependencies, environment files and credentials are excluded. Build output remains in ignored `.deploy/hostinger/`.
- Verified the supplied SSH host fingerprint, configured a dedicated SSH key outside the repository, and authenticated after the user added its public key. The private key is restricted to the current Windows account.
- Backed up the original document root outside the public directory. Uploaded and extracted the review release into a private staging directory, verified all 99 remote file checksums, and prepared guarded promotion/rollback scripts. Remote shell syntax checks passed. The original `default.php` checksum was unchanged after preparation.

Release: `carlperez-20261216200607` (identifier uses UTC).

ZIP SHA-256: `b2e7bc239bde930bb392c4f5f28b3093573f60e3863211e7fc66a740d2f7d643`.

Connection details, exact server paths and operational scripts are retained only in the ignored local deployment directory and private server staging directory.

## 2. Design review

No page design or website copy was changed. Actual desktop/mobile screenshots of the custom-domain artifact were inspected. The approved navy masthead, supplied logo/portrait, ivory navigation, larger bold menu labels, typography and existing animations are preserved. Representative layouts passed at 1440, 768 and 390px.

## 3. Audit matrix

| Category / scope | Status | Evidence and limits |
| --- | --- | --- |
| Functionality — prepared artifacts | PASS | Both review and indexable variants passed verification of 36 HTML pages, 1,938 local references, film search/detail navigation, local inquiry drafting, mobile Menu/Escape and custom 404. The existing GitHub Pages artifact also passed the generalized verifier. |
| Functionality — new site on public domain | NOT TESTED | The release is privately staged; public promotion has not occurred. Current HTTPS homepage and HTTP-to-HTTPS redirect respond successfully. |
| SEO — build configuration | PASS | Root-path URLs and approved-domain canonicals/social URLs checked; no GitHub hostname or `/Carl/` prefixes remain in emitted HTML. Review output disallows indexing and has an empty sitemap. Opt-in indexable output has 35 canonical sitemap URLs; its custom 404 remains noindex. |
| SEO — actual hosted release and search indexing | NOT TESTED | Pending public promotion and a separate explicit indexing decision. No search indexing guarantees are made. |
| Responsive/Visual | PASS | Actual prepared desktop/mobile screenshots inspected; five representative page types checked at 1440/768/390px. |
| Accessibility — scoped automated/menu checks | PASS | Five page types passed Axe scans in each deployment configuration. Mobile Menu/Escape and reduced-motion rendering passed the exercised browser paths. This is not a conformance certification. |
| Accessibility — assistive technology/device coverage | NOT TESTED | No new screen reader, Safari or physical-device session was performed. |
| Security/Privacy — preparation | PASS | Host fingerprint matched the supplied screenshot; strict host-key checking and key authentication used. Private key, backups and staged release remain outside the public root/source repository. Remote checksums match. `npm audit` found zero known vulnerabilities. Synthetic inquiry generated no submission request. No tracking/backend was added. |
| Security/Privacy — actual HTTP server directives | NOT TESTED | Header/cache/404 directives require validation after public promotion. No privacy-law certification or comprehensive server audit is claimed. |
| Performance — local artifact lab measurements | PASS | Lighthouse performance 98 mobile / 100 desktop; accessibility and best practices 100 in both modes. Mobile LCP 2.481s, TBT 26ms, CLS 0; desktop LCP 0.426s, TBT 0ms, CLS 0.004. Loopback static server, installed Windows headless Chrome, simulated mobile/desktop settings. |
| Performance — deployed conditions/field data | NOT TESTED | Hostinger cache/compression and real-user Core Web Vitals have not been measured for the prepared site. Local server did not model hosting cache/compression; existing unused CSS/JS and image delivery opportunities remain in the lab report. |
| Code/Regression | PASS | Astro check reported zero errors/warnings/hints. Both custom-domain builds produced 36 pages. All three verifier configurations passed. Formatting/diff checks and build guard checks passed. No browser runtime/resource errors were observed in those checks. |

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
- OpenSSH with pinned host-key checking: actual document root inspected, backup listed and checksummed, staged ZIP/file hashes verified, `sh -n` promotion/rollback scripts passed. Promotion/rollback themselves were not executed.
- `curl.exe` checks: current HTTPS homepage HTTP 200, HTTP redirects to HTTPS with 301, public homepage still **Coming soon** after preparation. DNS resolves through hosting CDN; no DNS change was made.

## 5. Outstanding items

Public promotion needs the user's decision because the request was to prepare deployment. After promotion, verify all public routes, the real server's `.htaccess` behavior, 404 responses, headers, cache and browser runtime. The existing form remains draft-only and indexing remains disabled. Existing final-content/image-rights/contact-process decisions remain relevant before an indexed business launch.

## 6. Launch readiness

**READY FOR REVIEW** — concrete package, verified private staging and rollback preparation are complete. This is not a claim that the new site has already been published or that all post-deployment checks have passed.

## 7. Next action

Decide whether to promote the staged review release to replace the current **Coming soon** page, retaining the noindex review policy.
