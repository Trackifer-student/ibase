# Search discovery

This change generates robots.txt, sitemap.xml and 395 page-specific HTML documents during the Vite build. The sitemap includes 390 canonical public URLs. All 347 course and AI lessons have initial HTML titles, descriptions, canonical URLs and public teaching text. Interactive exercises still run in React. Search, backup, review, vocabulary and the AI module alias are noindex and omitted from the sitemap. No personal progress or answer keys are generated.

Cloudflare assets use drop-trailing-slash HTML routing and a real noindex 404 page. The existing /api/* Worker routing and bindings remain unchanged. When changing the public hostname, update siteOrigin in src/data/seoRoutes.js. Curriculum additions automatically enter the sitemap. No last-modified dates are invented.

## Feedback assessment

Validated: missing crawl files; nested routes previously depended on JavaScript to update homepage metadata. Added initial HTML metadata and public lesson content as well as the crawl files.

Correction: robots.txt and a sitemap alone do not ensure indexing. Google can render JavaScript, but discovery, rendering and indexing are separate steps. Search Console ownership and indexing status have not been verified. Live raw HTTP fetches from this environment returned 403 even for the homepage, so they cannot establish Google's access or index status.

## Validation

Lint, build and all 90 tests pass. Local Cloudflare static asset routing returned 200 for every one of the 390 sitemap URLs, text/plain for robots.txt, application/xml for the sitemap and 404 for an unknown page. Browser testing confirmed the interactive lesson renders and client navigation updates metadata.

The full existing Worker could not start locally: workerd rejected its existing named MODEL export as a handler. Static routing was checked separately with the same asset options. This change does not alter that export or assistant code; full Worker runtime validation remains a limitation.

## Release and Search Console

Keep the PR unmerged until reviewed. After publishing, add a URL-prefix Search Console property for https://ibasefinance.zachblach07-56c.workers.dev/. Use the actual verification token Google supplies, then submit sitemap.xml and inspect the homepage and a lesson URL. Verification and submission are not completed by this change. Indexing timing and rankings are not guaranteed.

References:
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://support.google.com/webmasters/answer/9008080
- https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
