# Nova mAb search and analytics operations

## Production and publishing

The Astro build uses `SITE_URL` as the canonical HTTPS origin. The default is `https://novamab.vercel.app`. See `.env.example` for optional public settings. Set them in the appropriate Vercel environment and redeploy. For a local build, shell variables take precedence over the project’s `.env`. Keep account credentials outside the repository.

The public page catalog in `src/data/pages.ts` supplies metadata and the sitemap. Add a catalog entry when adding an indexable page, then pass its path to `SiteLayout`. Keep the masthead breadcrumb label and the catalog label consistent. The build checker compares the sitemap with all generated HTML pages and fails if a route is omitted. An error page is excluded. Vercel preview builds publish a noindex directive while retaining canonical production references.

Run `npm ci`, `npm run check`, `npm run build` and `python scripts/check-seo.py` before publishing. Python 3 is only needed for the last verification command. Hash-named Astro assets can be cached for one year. Original company images at stable URLs revalidate so corrections can appear promptly.

## Verify ownership and submit the sitemap

1. In Google Search Console add a **URL-prefix property** for the exact live Vercel origin including HTTPS. Choose the **HTML tag** method. Paste only the supplied content value into the Vercel Production variable `PUBLIC_GOOGLE_SITE_VERIFICATION`. Redeploy. Confirm the meta tag appears in the home page source and select **Verify**. Keep the value configured for future builds. For a client-owned custom domain, DNS TXT verification of a **Domain property** also covers its subdomains and protocols. Keep the registrar-issued email records intact. [Search Console verification](https://support.google.com/webmasters/answer/9008080)
2. Under **Sitemaps** submit `sitemap.xml`. Inspect the home, technology and diagnostics URLs with **URL Inspection**. Review the live fetch, Google-selected canonical, sitemap processing and Page indexing reports. Submit a recrawl request for representative updated pages if needed. [Sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. In Bing Webmaster Tools import the verified Search Console property or manually add the site. For its HTML meta method set `PUBLIC_BING_SITE_VERIFICATION` to the provided content value and redeploy before verification. Submit the same absolute sitemap URL, then check URL Inspection and crawl reports. [Bing Webmaster Tools](https://www.bing.com/webmasters/)
4. Review real impressions, clicks and queries by page and country after data accrues. Use field Core Web Vitals from Search Console or CrUX when traffic supports reporting. Track qualified partnership enquiries separately from general visits.

## Optional Google Analytics 4

The shipped site has analytics disabled. The client controls its GA4 property, consent policy and retention. After approving these, configure a web data stream and place its actual measurement ID in the Vercel Production variable `PUBLIC_GA4_ID`. Set Google Signals and advertising features according to the client’s privacy policy. Review GA4 enhanced measurement, data redaction and retention in the owner’s property, particularly before adding forms or custom events.

Connect an approved consent manager. On each navigation, expose its current analytics choice as a boolean in `window.novaAnalyticsConsent` before the analytics component executes, or dispatch the event after initialization. When the visitor changes their choice, set the property and dispatch:

```js
window.novaAnalyticsConsent = analyticsAllowed;
window.dispatchEvent(new CustomEvent("nova:analytics-consent", { detail: analyticsAllowed }));
```

The consent manager persists the choice and handles withdrawal, including clearing existing analytics cookies where applicable. The component loads the analytics tag only after an affirmative choice on the canonical origin. It honors Global Privacy Control and Do Not Track, disables advertising consent and disables measurement on withdrawal. The initial page-view configuration uses a path without query or fragment and an empty referrer. Check browser network traffic before consent, after consent and after withdrawal, then verify events in GA4 DebugView. [Google consent implementation](https://developers.google.com/tag-platform/security/guides/consent)

## Move to the client’s domain

1. Confirm the purchased hostname and choose apex or www as primary. Verify both old and new properties in Search Console and Bing. Inventory the existing web and email DNS records. Add the primary and alternate hostnames to the Vercel project and use its project-specific DNS values. Preserve mail and verification records. Confirm HTTPS works.
2. Set `SITE_URL` to the chosen primary HTTPS origin in Production and rebuild. Update the project’s domain redirects together with that release. Redirect the previous Vercel production hostname and the alternate hostname to the primary with a permanent path- and query-preserving redirect. Use Vercel domain redirects or host-conditioned redirects. An unconditional path redirect on the new primary would loop.
3. Test all seven paths on each old hostname, legacy HTML aliases and an unknown URL. Confirm the new host returns HTTP 200 for each indexable page and HTTP 404 for an unknown page. Check canonical, JSON-LD, social image URLs, robots and sitemap for the new host. Keep existing Google and Bing verification methods active for both properties.
4. Submit the new sitemap and use Search Console’s Change of Address where the move is eligible. Update approved directories, partner links, email signatures and any GA4 stream settings. Keep redirects in place for at least one year and monitor both properties during the transition. [Google site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## Local and off-site discoverability

Use the approved legal name, registered office and laboratory addresses shown on Contact. Obtain owner confirmation of a public phone, operating hours, visitor access, official social profiles and any map listings before publishing those details. Assess eligibility before creating or claiming a Google Business Profile. Maintain a single accurate listing for each eligible location. [Business Profile eligibility](https://support.google.com/business/answer/3038177)

Seek relevant editorial links from authorized collaborators, research institutions and verified company directories. Where authorized, publish dated research updates or publications with named contributors, evidence and clear development status. Link those resources back to the relevant technology or diagnostics page. Add official social profile URLs to the organization entity only after the company verifies ownership. Monitor branded and non-branded queries independently.
