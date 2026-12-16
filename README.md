# Carl Perez — Independent Literary Agent

An original, multi-page editorial website built with Astro, TypeScript, Tailwind CSS, GSAP, and ScrollTrigger. The approved review site is live at **https://carlperez.independentliteraryagent.net/**. Current custom-domain publication status is recorded in `docs/HOSTINGER-DEPLOYMENT.md`; `docs/DEPLOYMENT.md` records the separate GitHub Pages preview.

## Local review

```powershell
npm install
npm run dev
```

Open **http://127.0.0.1:4321/**. The development server binds to the local machine only.

For the static production build:

```powershell
npm run build
npm run preview -- --port 4322
```

Open **http://127.0.0.1:4322/**. The final audit and browser tests use this production preview.

## Delivered pages

The header preserves the requested labels and order: Home, About, Representation, Books, Featured Book to Film, Approach, Blog, CAA, Perspectives, Contact.

There are 36 HTML pages: 10 primary pages, six reading details, six original journal articles, 12 adaptation details, privacy/site notes, and a custom 404. The reading and journal details preserve the reference's separate-page pattern using new titles and original content.

Additional output: `robots.txt`, `sitemap.xml`, a custom SVG favicon, locally hosted fonts, and responsive WebP photography.

## Editing

| Area | Location |
| --- | --- |
| Books, articles, adaptations, navigation, services | `src/data/site.ts` |
| Individual routes | `src/pages/` |
| Shared metadata and shell | `src/layouts/Layout.astro` |
| Reusable page elements | `src/components/` |
| Design tokens, layout, responsive behavior | `src/styles/global.css` |
| CAA reference composition and responsive layout | `src/styles/caa.css` |
| Navigation, filtering, photo viewer, inquiry drafts, motion | `src/scripts/site.ts` |
| Local media | `public/images/` |
| Image dimensions | `src/data/image-dimensions.json` |

The portrait establishes Carl's visual identity on Home, About, and Contact. The event artwork appears uncropped on Home and Books. Original PNGs in the user's Downloads folder are preserved. Build output uses optimized WebP versions.

## Content and assets

Public copy focuses on literary philosophy, editorial process, and original craft commentary. Repetitive development banners and demo labels have been removed at the client's request. No credentials, publishing deals, represented authors, testimonials, event attendance, or professional affiliations are invented. Content approval remains a private launch-review item rather than a repeated notice in the visitor experience.

The six classic books are **reading recommendations**, not a represented list. Their typographic covers are original editorial designs, not publisher jackets. Adaptations are independent cultural selections with original craft notes and links to official film, trailer, and book information. Atmospheric film artwork uses stock photography, not film stills.

The promotional visual is client supplied. Its banner text and QR code are part of the supplied artwork; their claims and destination are not verified. Event attendance and any connection to the featured book require confirmation before launch.

Stock download URLs and the Unsplash license are recorded in `docs/image-sources.json`. Its separate `referenceImages` list records the two architectural scenes reused from the CAA reference at the client's explicit request; their publication rights have not been independently verified. The portrait and promotional image are client-supplied assets. Confirm publication rights before launch. Fonts use the SIL Open Font License distributed with the Fontsource packages. GSAP is distributed under its package's standard license. The reference person's portrait, personal details, and branding are not used.

The CAA page follows the reference's architectural hero, profile panel, source/context section, and courtyard contact sequence in the site's existing palette. The profile is labeled **Personal Portfolio**; its original bar motif is decorative, not a CAA-issued credential or encoded identity document. One clear independence statement remains beside the hero actions, with a link to the official CAA Books website.

## Inquiry behavior

The form validates required fields, email format, and message length. It builds a reviewable local draft, supports downloading a text file, and lets the visitor return to editing. It sends no message or network request, uses no browser storage, and clears its state on page exit. Without JavaScript, the explanatory fallback is visible and the prepare control cannot submit the form.

No placeholder email address is displayed. An optional client-confirmed address can be supplied using `PUBLIC_CONTACT_EMAIL`; that enables direct-address display and an email-application draft action. It still requires the visitor to send the message separately. No server endpoint or delivery service is included. The form clearly states its draft-only behavior.

## Indexing and configuration

Copy `.env.example` only when configuration is needed. Without `PUBLIC_SITE_URL`, all pages are `noindex, nofollow`, robots disallows crawling, the sitemap is empty, and no canonical domain is invented.

`PUBLIC_SITE_URL` enables absolute canonical/social URLs and minimal WebSite structured data. Search indexing additionally requires `PUBLIC_INDEXABLE=true`; otherwise the sitemap stays empty, robots disallows crawling, and every page stays noindex. The custom 404 always remains noindex. Public environment values are intentionally public and must never contain secrets.

## GitHub Pages preview

The repository is `jay-rtl/Carl`; its Pages preview uses `https://jay-rtl.github.io/Carl/`. Source changes on `main` trigger `.github/workflows/deploy.yml`, which builds on Node 24 using the official Astro action and deploys with GitHub Pages.

`npm run build:github-pages` builds for the `/Carl/` subdirectory, fixes emitted root-relative links/images, preserves the active navigation state, and sets accurate canonical/social URLs. Preview indexing remains disabled. Ordinary `npm run dev` and `npm run build` continue to use the local root path.

To verify a deployment build locally without replacing `dist/`:

```powershell
$env:DEPLOY_OUT_DIR = '.deploy/dist'
npm run build:github-pages
Remove-Item Env:\DEPLOY_OUT_DIR
node scripts/verify-deployment.mjs --local
```

`node scripts/verify-deployment.mjs` checks the live preview against that artifact: all HTML routes, metadata, mounted asset paths, representative accessibility/responsiveness, film search, local inquiry drafting, mobile navigation, and 404 handling. Deployment artifacts and generated browser screenshots stay out of Git. GitHub authentication comes from the existing credential manager and is never written into source.

## Custom-domain hosting

Target: **https://carlperez.independentliteraryagent.net/**. Preparation/publication status and executed checks are recorded in [docs/HOSTINGER-DEPLOYMENT.md](docs/HOSTINGER-DEPLOYMENT.md).

```powershell
npm run check
node scripts/build-hostinger.mjs
$env:DEPLOY_VERIFY_ROOT = '.deploy/hostinger/site'
$env:DEPLOY_VERIFY_SITE = 'https://carlperez.independentliteraryagent.net/'
$env:DEPLOY_VERIFY_REPORT_DIR = '.deploy/hostinger'
node scripts/verify-deployment.mjs --local
```

The prepared static files, ZIP, per-file SHA-256 manifest and release metadata are in ignored `.deploy/hostinger/`. The ZIP contains the **contents** of the document root, including its `.htaccess`; it contains no server runtime, source files, keys or environment configuration. The optional `--indexable` build flag requires a separate explicit launch decision. Without that flag, review indexing remains disabled.

Keep SSH credentials and private keys outside source control. Back up and verify the exact subdomain document root before promotion; do not change the parent WordPress site's configuration. Private staging, backup metadata and guarded promotion/rollback commands are recorded separately from the public source. A local static-server check does not validate the hosting server's `.htaccess`; check actual HTTP behavior after promotion.

Unset the three `DEPLOY_VERIFY_*` variables after custom-domain checks to restore the verifier's normal GitHub Pages defaults. Other verifier options are `DEPLOY_VERIFY_INDEXABLE=true` for an explicitly indexable build, and `HOSTINGER_RELEASE_DIR` for an alternate private build directory inside `.deploy/`.

## Verification

```powershell
npm run format:check
npm run build
npm run audit:links
npm test
npm audit
node scripts/svg-smoke.mjs
npm run audit:performance
npm run audit:performance -- /caa/
```

Playwright uses installed Google Chrome and Microsoft Edge. The performance script uses the installed Windows Chrome path. Update these local-tool paths for another environment. `npm test` starts/reuses the production preview on port 4322, so build first. Link audit checks emitted HTML, local assets, anchors, metadata, and duplicate titles. External verification is available through `node scripts/check-external.mjs`; previously successful results are reused, with new or unsuccessful URLs fetched again.

The `css-what` override selects the patched 8.1.0 selector parser or a compatible later release because Astro's SVG optimization dependency otherwise resolves an affected version. `npm audit` and an SVGO stylesheet optimization smoke check cover the scoped change. Reassess the override after the upstream dependency updates.

`npm run assets` regenerates media from the original local PNG paths and the recorded stock URLs, then updates dimensions. All media required to run the delivered site is already present; the asset command is not needed for ordinary development or builds.

The original delivery report is **[docs/AUDIT.md](docs/AUDIT.md)**. The current CAA redesign and website-wide copy review are documented in **[docs/CAA-CLEANUP-AUDIT.md](docs/CAA-CLEANUP-AUDIT.md)**. Saved screenshots and Lighthouse HTML reports are under `docs/`.

## Launch gate

The user has authorized both the GitHub Pages preview and publication of the custom-domain review site. These remain review sites: the inquiry form sends no email and indexing is disabled. Before a separately approved indexed business launch, confirm the real contact/submission process, service details, image/event claims, and production privacy arrangements. See the current deployment report for executed checks and remaining limits.
