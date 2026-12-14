# GitHub Pages review preview

Repository: https://github.com/jay-rtl/Carl

Preview target: https://jay-rtl.github.io/Carl/

The user authorized publishing the existing site as a live preview. GitHub Pages is configured for HTTPS and workflow-based publication. `.github/workflows/deploy.yml` builds on Node 24 and publishes source changes on `main`.

The preview stays `noindex, nofollow`; inquiry handling remains local draft preparation with no automatic email delivery. Source and optimized public assets are tracked. Dependencies, build output, credentials, and generated screenshots are excluded.

Before publication, `npm run build:github-pages` passed and `node scripts/verify-deployment.mjs --local` verified 36 HTML pages, 1,866 local references, canonical metadata, five accessibility page types, three viewport widths, film search, inquiry drafting, mobile menu behavior, and custom 404 handling without runtime errors. Live verification results will be recorded after the workflow completes.
