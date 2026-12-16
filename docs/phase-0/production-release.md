# Phase 0 approved production release

## Founder authorization

On December 14, 2026 the founder personally reviewed preview `dpl_3GcLbK4kFD43SENet8ubNW2VjAXQ` and stated: “This accurately reflects the previously approved AOAI website design that I wanted restored.” The current visual experience is the official AOAI Phase 0 UX baseline. Its screenshots, original assets, palette, typography, catalog categories and price figures are preserved in the existing evidence and master prototype.

The founder explicitly authorized committing the implementation and documentation, correcting the storefront production source, deploying to both corporate domains, enabling forms, labeled end-to-end production tests, desktop/tablet/mobile captures, and rollback documentation. Pricing reassessment, package restructuring, project renaming, portfolio expansion and future functionality are deferred. No new visual work is included in this release.

## Rollback checkpoint

Before release, `www.aoaisolutions.dev` points to `dpl_83ivA168RpbUqqRnKYC3z6FTG1ut` (`aoai-landing-8r6ltylur-aoai.vercel.app`). The apex domain redirects to www. Both domains belong to existing storefront project `prj_WX1OnKacpdwVMFzOUSh8JQy5CtnD`. [Pre-release settings](evidence/pre-release-project.json) preserve source/build/cron metadata without credentials.

For a confirmed serious storefront regression, roll back only this project to the deployment above using Vercel rollback, then verify apex/www, catalog and inquiry availability. That historical deployment contains the old source and is an emergency fallback, not the approved visual baseline. Rollback can disable automatic domain assignment; explicitly promote a corrected, tested production deployment to resume releases. Never roll back or rewire the separate API project as part of a storefront rollback.

The approved protected preview is a visual reference and has forms compiled off; do not promote that exact artifact. Build the same source with production mode, test enabled forms with interception locally, stage a production-target build, verify, then assign the existing production domains.

## Infrastructure boundary

API project `prj_WSEA9hYddJ2JpD94cTKHgWGkr4v4` remains linked to `Alpha-Omega-AI-Solutions/AO-AI-Solutions`, branch `main`. Its current deployment is `dpl_37tWHWDKdDLvR84xNxkpLcNChJ6M`, and its `/api/system-health` cron remains scheduled at `17 9 * * *`. Supabase, Resend and API environment variables are preserved. The old storefront also inherited the main application's cron from the incorrect repository link; the corrected static storefront delegates backend operations to the separate API project and does not duplicate that cron.

The standalone repository is `Alpha-Omega-AI-Solutions/aoai-landing`, production branch `master`. The remote tip `d5102bd` is an ancestor of local `b018913`; the five local historical commits are preserved. Source correction will retain the existing project ID and domains. No repository or project rename is included.

## Release-specific functional changes

The production build enables the already approved contact/consultation and review components and restores indexing. `/ai-audit`, a previously published route outside the restored standalone site, redirects temporarily to the existing digital-presence-assessment inquiry instead of returning a dead page. Response headers match the preview's MIME/referrer protection. No prices, logo bytes, typography, colors or visual component arrangement change.

## December 16 production verification

The [live storefront](https://www.aoaisolutions.dev) serves deployment `dpl_C8KcuKLpAnG1MueJQ3q8jsjf99T9` from standalone commit `c3840ec`. The apex redirects to www. The deployment was staged from a clean archive of the committed build files and promoted on the existing project. The remote build produced the same JS and CSS bundle filenames as the tested local production build. The earlier staged candidate omitted CSS build configuration and was never assigned the production domains.

| Status | Check | Evidence |
| --- | --- | --- |
| PASS | Approved visual baseline, launch cleanup and branding | The founder-approved preview remains the official baseline. Live home/catalog and their metadata contain no pre-launch wording. Inspected hero and social images contain the original logo without launch text. Four served brand assets matched their original bytes. |
| PASS | Domains, catalog, navigation and SEO | Public home/catalog, robots, sitemap, social image and review feed returned 200. Canonicals, index controls, apex redirect, legacy `/ai-audit` redirect and service selection handoff passed. |
| PASS | Responsive behavior | Headless Edge at desktop 1440px, tablet 768px and mobile 390px. Both pages fit the viewport and catalog links reached the correct intake selection. |
| PASS | Contact, consultation and review browser submissions | One labeled request per flow, with desktop contact and mobile consultation/review. All returned success with a record ID and showed the expected visible confirmation. [Live evidence](evidence/live-production/verification.json). |
| PASS | Form validation and observed spam guard behavior | Blank forms failed browser validation. Both API routes rejected invalid data with 400 and returned the expected empty success response for a populated honeypot. Independent database absence for these probes was unavailable. Formspree is inactive. |
| PASS | Error display and retry | Live UI with requests intercepted locally displayed errors, retained input and re-enabled submit for both form types. [Feedback and asset evidence](evidence/live-production/feedback-assets.json). |
| PASS | Test review excluded from publication | The labeled review was absent from the fetched JSON and rendered page. Source sets new reviews to pending and uses a separately curated feed. No approval or publication was performed. |
| PASS | API schedule configuration | The separate API project still points at `dpl_37tWHWDKdDLvR84xNxkpLcNChJ6M` with `/api/system-health` enabled daily at 09:17 UTC. The static storefront retired the inherited duplicate cron. |
| FAIL | Automatic Vercel Git connection | Vercel CLI rejected the standalone repository connection. The old main-repo link was removed during the connection attempt and read-back shows the storefront is unlinked. Production runs the approved standalone commit through its source upload. The repository remains on GitHub and the existing API Git connection is separate. A Vercel/GitHub administrator needs to verify repository access and reconnect the storefront to `master` for automatic deploys. [Vercel Git settings](https://vercel.com/aoai/aoai-landing/settings/git). |
| OUTSTANDING | Independent Supabase row read-back and moderation approval workflow | The inspected API source returns IDs only after Supabase insert and row selection, which is stronger evidence than HTTP status alone. Local Supabase values are placeholders, and Vercel production values are sensitive. The test rows and pending review status were not independently queried. The approval path was reviewed in source, with no live approval of the test. |
| PASS (founder confirmed) | Production form functionality and email receipt | The founder personally tested the live forms and confirmed notifications arrived directly in the designated inbox. This is founder confirmation of live delivery. The independent browser verification and save acknowledgments are recorded separately above. |
| OUTSTANDING | Latest scheduled heartbeat | Configuration was verified, but the relevant scheduled runtime log query returned no records. The latest successful heartbeat needs independent database or monitoring access. |

Test marker `AOAI PHASE0 TEST 20261216T135652`. Save acknowledgments returned contact `06517682-10bf-4f4c-9d39-b9f940458a7e`, consultation `5c834de8-09b2-4d5e-aeb7-cf7861548633`, and review `0849f5b9-ad93-4e8c-b8b5-9aa82f131627`. No repeated submissions were made. Use the marker in Supabase, Resend and the receiving inboxes to corroborate these records when access is available.

Live screenshots by viewport: [desktop home](evidence/live-production/home-desktop.png), [desktop catalog](evidence/live-production/catalog-desktop.png), [tablet home](evidence/live-production/home-tablet.png), [tablet catalog](evidence/live-production/catalog-tablet.png), [mobile home](evidence/live-production/home-mobile.png), [mobile catalog](evidence/live-production/catalog-mobile.png).

## Infrastructure closeout

| Status | Check | Evidence |
| --- | --- | --- |
| PASS | Live deployment and API separation | Apex and www still resolve to `dpl_C8KcuKLpAnG1MueJQ3q8jsjf99T9`, with apex redirecting to www. API still resolves to `dpl_37tWHWDKdDLvR84xNxkpLcNChJ6M`. The rollback point remains `dpl_83ivA168RpbUqqRnKYC3z6FTG1ut`. |
| PASS | Live form functionality and inbox delivery | The founder personally confirmed both. Independent browser checks and API save acknowledgments remain documented above. |
| PASS | Health endpoint and scheduling configuration | The API endpoint returned the expected HTTP 401 without scheduler credentials. Vercel confirms `/api/system-health` is enabled at 09:17 UTC daily. No health run was triggered. |
| PASS | Curated review rendering | A synthetic curated feed entry rendered in an isolated browser session with requests intercepted. This verifies the storefront side of publication. The actual feed was left unchanged and the test review remains unpublished. |
| BLOCKED | Latest successful heartbeat, persistence and pending moderation status | Available Vercel logs did not establish the latest heartbeat. Local database credentials are placeholders and no authenticated Supabase data connector was available. [Read-back SQL](production-readback.sql) returns only the expected heartbeat and three labeled records. A project administrator can use SQL Editor and share the four result rows without sharing secrets. |
| FAIL | Automatic storefront Git connection | The last CLI connection failed and Vercel still reports no linked repository. Vercel identifies organization installation `126158026` as restricted. The repository's inclusion in that installation requires an organization administrator to confirm. [GitHub app installation](https://github.com/organizations/Alpha-Omega-AI-Solutions/settings/installations/126158026). |
| BLOCKED | Git preview and controlled promotion verification | Requires Git connection. Confirm the production branch and safeguards before connecting. Git-triggered branch preview has not been exercised in this closeout. |

### Git connection and controlled releases

The GitHub administrator should keep all existing Vercel app selections and add only `Alpha-Omega-AI-Solutions/aoai-landing` if absent. The expected production branch is `master`. Before reconnecting the existing `aoai-landing` Vercel project, confirm the remote branch descends from release commit `c3840ec` and inspect any storefront changes since that commit. Disable automatic production domain assignment before making the connection, then read back both domain pointers and the linked repository and production branch. Use a nonproduction branch for future previews. Stage a production build and explicitly promote it when ready, following the [Vercel deployment environments guide](https://vercel.com/docs/deployments/environments). The separate API project is outside this source change.

Formal Phase 0 closeout remains pending the database and monitoring read-back and the Git connection checks. No new production deployment, submissions, email investigation or moderation change was performed during this closeout.
