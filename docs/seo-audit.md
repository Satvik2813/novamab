# Nova mAb Biosciences production SEO audit

**6 December 2026.** All seven public pages passed production crawl checks and scored 100 in the final mobile Lighthouse SEO audit. The largest measured performance gain was on Leadership, from 82 to 100. The remaining items that need company input are search-property verification, optional consent and analytics configuration, and confirmation of the registered-office map pin. [Live site](https://novamab.vercel.app/) | [Measurement records](seo-measurements.json) | [Owner instructions](search-operations.md)

## Scope and starting point

The audit covered the static Astro pages, shared layouts and components, data modules, CSS, fonts, the 24 original files under public/assets, package scripts, framework configuration and Vercel routing. The baseline was revision 8114e27. The measured release was c484ec3. The baseline already served readable HTML with one primary heading per page, responsive navigation and substantive company and research information. The release builds on that foundation using Astro's static output. [Astro site configuration](https://docs.astro.build/en/reference/configuration-reference/#site) | [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## Findings and implementation

| Baseline finding | Production change |
| --- | --- |
| Sitemap and robots endpoints returned 404. Search signals lacked a shared production origin. | Added build-generated sitemap.xml and robots.txt. A typed page catalog supplies the sitemap and layout. The regression checker compares it with generated HTML. SITE_URL sets the canonical HTTPS origin across metadata and discovery files. |
| Clean routes and directly served index.html variants could describe the same page. | Each indexable page publishes its own absolute clean canonical. Vercel permanently redirects legacy aliases. Tracking-query variants point to the same clean canonical. |
| Missing URLs lacked a branded error page. Preview indexing and domain migration needed explicit handling. | Added a branded noindex error document and verified HTTP 404 on unknown public URLs. Preview builds carry noindex and retain the production canonical origin. |
| Generic titles limited differentiation. Some internal link text and scientific relationships offered little context to crawlers. | Assigned distinct search intent, title and description to all seven pages. Improved contextual links and directions labels. Checked the heading outline, navigation, semantic landmarks and content without JavaScript. |
| The organization, people, sites and breadcrumbs had no shared structured representation. | Added build-time JSON-LD with connected identifiers, using the same company, page and leadership records as the visible site. |
| Social sharing metadata was incomplete. | Added page-specific Open Graph and X titles and descriptions, absolute preview URLs, image descriptions and large-card metadata. Four 1200 by 630 previews use the company logo and approved site imagery. |
| Some images lacked dimensions or responsive variants. Large evidence images and a lazy-loaded lead portrait delayed rendering. | Audited 37 rendered image occurrences. Added intrinsic dimensions, descriptive or empty decorative alt text, responsive sizes and loading priorities. Diagnostic cards request thumbnails sized to the visible tissue image, with original evidence available at full resolution. The lead image can load promptly. |
| Third-party font CSS introduced a request chain. Asset caching needed to distinguish files which can change at a stable URL. | Self-hosted the existing DM Sans and Manrope Latin variable fonts with their licenses and preloads. Fingerprinted Astro assets cache for one year. Stable original image URLs revalidate. The mobile menu uses a small inline listener. |
| Search verification and consent-gated analytics lacked deployment configuration. | Added optional environment variables and an owner runbook. Analytics is disabled by default. Loading requires the production origin and affirmative consent. Withdrawal, Do Not Track and Global Privacy Control are handled. |
| The registered-office directions link could not be confirmed during external tests. | Kept the client-supplied pin and existing street address. The laboratory directions link responded successfully. Request a verified full-length office Maps URL from the client. |

The sitemap and canonical implementation follow Google's guidance for choosing consistent absolute URLs. The site exposes crawlable links, text and leadership relationships directly in the response. Requests using Googlebot, Bingbot, OAI-SearchBot and PerplexityBot user agents received HTTP 200 in the access checks. Actual crawl activity and search-engine inclusion require external reporting. [Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | [Sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Published page metadata and search intent

These are the titles and descriptions in the built HTML. Keyword selection used the company's published research focus, named markers, leadership and addresses alongside regional industry and pathology terminology. The selection is qualitative. No search volume, position or competitor traffic estimate was available. [Telangana life sciences](https://invest.telangana.gov.in/sectors/life-sciences/) | [Regional antibody research terminology](https://www.aragen.com/solutions/small-molecules/discovery/biology/cell-and-protein-sciences/antibody-discovery/) | [AIIMS Gorakhpur IHC terminology](https://aiimsgorakhpur.edu.in/wp-content/uploads/2026/11/ihc-antibody-specification.pdf)

### /

- **Title** Nova mAb Biosciences | Recombinant Antibodies for Cancer Diagnostics
- **Description** Nova mAb Biosciences develops recombinant monoclonal antibodies in Hyderabad, India, for cancer biomarker detection and tissue-based immunohistochemistry (IHC).
- **Search intent** Nova mAb Biosciences, Nova mAb, recombinant antibodies for cancer diagnostics in India.

### /company

- **Title** Biotechnology Research in Hyderabad | Nova mAb Biosciences
- **Description** Learn why Nova mAb Biosciences was founded in Hyderabad and how its team is developing Indian recombinant antibody technology for tissue-based cancer diagnostics.
- **Search intent** biotechnology research company in Hyderabad, Indian biotechnology company developing recombinant antibodies.

### /technology

- **Title** Recombinant Monoclonal Antibody Development | Nova mAb Biosciences
- **Description** Explore Nova mAb’s antibody discovery, recombinant engineering, production and diagnostic validation platform, from single B-cell screening to tissue evaluation.
- **Search intent** recombinant monoclonal antibody development, antibody discovery and tissue evaluation.

### /diagnostics

- **Title** IHC Antibody Research and Cancer Biomarkers | Nova mAb Biosciences
- **Description** Explore Nova mAb’s early immunohistochemistry feasibility work on six tissue markers: SMA, Desmin, ER, PR, CK7 and CK20. View staining images for each marker.
- **Search intent** IHC antibody research, tissue staining feasibility for SMA, Desmin, ER, PR, CK7 and CK20.

### /leadership

- **Title** Scientific and Business Leadership | Nova mAb Biosciences
- **Description** Meet T. Vijayaraghavan, K. Venkat Reddy, Dr. Mukesh Gandhari and Dr. P. Srinivas Reddy, the team guiding Nova mAb’s research, strategy and operations.
- **Search intent** Nova mAb leadership and each of the four leaders by full name.

### /partnerships

- **Title** Antibody Research and Diagnostic Partnerships | Nova mAb Biosciences
- **Description** Discuss antibody research, diagnostic development and distribution opportunities with Nova mAb for academic institutions, pathology labs and industry partners.
- **Search intent** antibody research collaborations in India, diagnostic development partnerships for pathology labs.

### /contact

- **Title** Contact Us in Hyderabad | Nova mAb Biosciences
- **Description** Find Nova mAb’s Hyderabad laboratory and registered office, get directions, and contact the team for scientific collaborations, diagnostics or business enquiries.
- **Search intent** Nova mAb Hyderabad laboratory, Nova mAb Secunderabad registered office, scientific and business enquiries.

Broad biopharmaceutical terms are less specific than the published antibody platform and IHC feasibility work. The diagnostics descriptions identify the stage of research. The partnerships page describes collaboration opportunities. Commercial availability, clinical validation, certification, efficacy and third-party endorsements require separate evidence.

## Entity, local and social search

All pages identify Nova mAb Biosciences Private Limited, its alternative name Nova mAb and its website, with stable Organization and WebSite identifiers. Each page has a WebPage node or its AboutPage or ContactPage subtype. Each interior page has a two-level BreadcrumbList. The Leadership page connects four Person entities to the organization and to their visible biographies. Chairman and Managing Director appear as formal titles where supported. Schema types and properties were checked against the Schema.org vocabulary and internal identifiers were resolved. Google decides how search features appear. [Organization markup](https://developers.google.com/search/docs/appearance/structured-data/organization) | [Breadcrumb markup](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) | [Schema.org vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld)

Location data distinguishes the AIC-CCMB laboratory on Uppal Road in Hyderabad from the registered office in East Marredpally, Secunderabad 500026, Telangana, India. The organization graph includes both postal addresses and the approved general, scientific and business contacts. The graphs and social cards use confirmed company information. The materials provided no verified official social accounts or sufficient evidence for a marketed clinical product, ratings or a priced service. No profile handles, reviews, business hours or commercial offers were added.

## Measured mobile performance

Lighthouse 13.7.0 ran in headless Chrome with its mobile simulated profile against the same production hostname before and after deployment. Each row compares one baseline and one final run. Diagnostics also had two additional final runs. A value pair reads from baseline to release. LCP is in seconds, TBT is in milliseconds, and CLS is unitless. Scores are out of 100.

| Page | Performance | SEO | Accessibility | Best practices | LCP (s) | CLS | TBT (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | 98 to 99 | 100 to 100 | 100 to 100 | 100 to 100 | 1.83 to 1.71 | 0.000 to 0.000 | 0 to 76 |
| /company | 98 to 100 | 92 to 100 | 100 to 100 | 100 to 100 | 1.87 to 1.27 | 0.000 to 0.000 | 0 to 0 |
| /technology | 90 to 100 | 100 to 100 | 100 to 100 | 100 to 100 | 2.28 to 1.48 | 0.000 to 0.000 | 0 to 0 |
| /diagnostics | 90 to 100 | 100 to 100 | 100 to 100 | 100 to 100 | 2.83 to 1.92 | 0.115 to 0.000 | 0 to 0 |
| /leadership | 82 to 100 | 100 to 100 | 100 to 100 | 100 to 100 | 2.96 to 1.26 | 0.000 to 0.000 | 0 to 0 |
| /partnerships | 98 to 100 | 92 to 100 | 100 to 100 | 100 to 100 | 1.84 to 1.26 | 0.020 to 0.000 | 0 to 0 |
| /contact | 98 to 100 | 100 to 100 | 100 to 100 | 100 to 100 | 1.84 to 0.96 | 0.000 to 0.000 | 0 to 0 |

Both diagnostic repeats scored 100 for performance and SEO with LCP around 1.92 seconds. The homepage final run recorded 76 ms of TBT and a performance score of 99. Lighthouse still flagged opportunities around image delivery, render-blocking CSS, dependency chains and back/forward cache. The evidence file records the per-run findings and timestamps. Responsive image encoding preserves the approved design and access to the original microscopy images. [Astro image delivery](https://docs.astro.build/en/guides/images/)

These are lab measurements. The PageSpeed Insights API returned HTTP 429 during the field-data attempt. Field LCP, CLS and INP remain unverified. TBT is a lab responsiveness measurement. Production INP, search impressions, indexing, rankings and conversions require sufficient real traffic or owner-account reporting.

## Validation and design preservation

| Check | Observed result |
| --- | --- |
| Build and type checks | Production build succeeded with seven indexable pages, one custom error page and two discovery endpoints. Astro checked 24 files with zero errors, warnings or hints. |
| Lint and retained regression test | Structural HTML lint using html-validate 11.26.0 passed, as did git diff --check and python scripts/check-seo.py. The project has no separate ESLint script. |
| Live crawl | All seven pages returned 200. Checked 20 permanent redirects, 146 internal link occurrences with fragment targets, and 92 distinct referenced asset URLs. Two deliberately absent URLs returned 404 and noindex. |
| Rendered HTML | Source HTML contained each heading, title, description, canonical, JSON-LD and social preview before scripts ran. Every image had an alt attribute and every route was readable with JavaScript disabled. |
| Search endpoints | robots.txt names the production sitemap. sitemap.xml contains all seven clean indexable pages. Query variants canonicalize to the clean path. Preview and custom-origin test builds emitted the intended index and domain signals. |
| Browser interactions | Checked mobile menu open, Escape, close and navigation, native accordion interaction and the location anchor. No browser page errors were observed in these checks. |
| Visual comparison | Compared all seven routes at 390, 768 and 1440 CSS pixels against the baseline. Visible text matched and there was no horizontal overflow. The largest measured geometry difference was 0.313 CSS pixels. Leadership geometry matched at all three widths and the original portrait files matched byte for byte. Small raster differences occur with responsive image delivery. |
| Analytics | No active GA tracking in production. Simulated consent tests covered default denial, grant, repeated grant, revocation and Global Privacy Control. No analytics ID or ownership token was fabricated. |
| External destinations | The laboratory Maps link returned 200. The registered-office short link timed out in both browser and command-line checks. Three published mailto addresses passed syntax checks. Delivery requires mailbox access. |

## Owner actions and custom domain migration

1. Add the current HTTPS URL-prefix property in Google Search Console. Put the supplied HTML meta content value in the Vercel Production variable PUBLIC_GOOGLE_SITE_VERIFICATION, redeploy, and verify. Submit sitemap.xml and inspect the homepage, Technology and Diagnostics URLs. In Bing Webmaster Tools, import the verified property or use PUBLIC_BING_SITE_VERIFICATION and submit the same sitemap. [Google verification](https://support.google.com/webmasters/answer/9008080) | [Bing Webmaster Tools](https://www.bing.com/webmasters/)
2. For the purchased domain, obtain the exact hostname and delegated DNS access from its owner. Record current mail and verification records. Add the domain to Vercel, apply the project-specific DNS values and verify HTTPS. Set SITE_URL to the chosen primary HTTPS origin and redeploy. Permanently redirect old hosts to the same paths and query strings. Verify both search properties, submit the new sitemap, use Change of Address where eligible, and monitor both hosts. [Domain migration instructions](search-operations.md#move-to-the-clients-domain) | [Google site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
3. If the client wants GA4, connect its approved consent manager, set the actual PUBLIC_GA4_ID in Production, and test the complete consent and withdrawal flow in the browser and GA4 DebugView. [Analytics setup](search-operations.md#optional-google-analytics-4)
4. Obtain an independently verified long-form registered-office Maps URL. Confirm public visiting arrangements before claiming an eligible Business Profile. Keep approved legal name, address and contact details consistent across institutional directories. Ask authorized research partners for accurate editorial links. Publish approved research updates with named contributors and evidence. Track branded and non-branded impressions and qualified enquiries separately. [Local and off-site instructions](search-operations.md#local-and-off-site-discoverability)

## Files created or modified

The following inventory covers the baseline-to-release diff plus the audit deliverables. Generated dist output is excluded.

### Created

- `.env.example`
- `docs/search-operations.md`
- `docs/seo-audit.md`
- `docs/seo-measurements.json`
- `public/assets/social/brand.jpg`
- `public/assets/social/diagnostics.jpg`
- `public/assets/social/partnerships.jpg`
- `public/assets/social/technology.jpg`
- `scripts/check-seo.py`
- `src/assets/fonts/DM-Sans-OFL.txt`
- `src/assets/fonts/Manrope-OFL.txt`
- `src/assets/fonts/dm-sans-latin.woff2`
- `src/assets/fonts/manrope-latin.woff2`
- `src/components/Analytics.astro`
- `src/components/ResponsiveImage.astro`
- `src/data/images.ts`
- `src/data/leadership.ts`
- `src/data/pages.ts`
- `src/data/schema.ts`
- `src/pages/404.astro`
- `src/pages/robots.txt.ts`
- `src/pages/sitemap.xml.ts`

### Modified

- `.gitignore`
- `astro.config.mjs`
- `src/components/LeadershipPortrait.astro`
- `src/components/PageMasthead.astro`
- `src/data/company.ts`
- `src/layouts/SiteLayout.astro`
- `src/pages/company.astro`
- `src/pages/contact.astro`
- `src/pages/diagnostics.astro`
- `src/pages/index.astro`
- `src/pages/leadership.astro`
- `src/pages/partnerships.astro`
- `src/pages/technology.astro`
- `src/styles/site.css`
- `vercel.json`
