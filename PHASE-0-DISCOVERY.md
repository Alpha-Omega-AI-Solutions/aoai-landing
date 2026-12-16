# AOAI Solutions Phase 0 discovery and case study record

## December 11, 2026 — Production baseline

The public homepage and sitemap returned HTTP 200. `/catalog.html` and `/reviews.json` returned 404. Vercel maps the apex to `www.aoaisolutions.dev`, whose active deployment is [dpl_83ivA168RpbUqqRnKYC3z6FTG1ut](https://vercel.com/aoai/aoai-landing/83ivA168RpbUqqRnKYC3z6FTG1ut). Its source is `AO-AI-Solutions/main` at `02890e4`, although an earlier storefront deployment was built from `aoai-landing/master` at `bfc7219`. `api.aoaisolutions.dev` resolves to the separate `ao-ai-solutions` project. Treat restoration of the storefront source and restoration of the missing catalog as one release proposal, with their own rollback baseline.

## Design provenance

| Reference | Evidence |
| --- | --- |
| `163bc7e` | Hero and footer logo identified as official in the commit message |
| `83b5017`, `6a62630` | Initial catalog and blue/gold brand revision |
| `d5102bd`, `0ec2f8a`, `af8702b`, `bfc7219` | Contact and catalog alignment, logo treatment, responsive refinements and review intake |
| `d395b38`, `b018913` | Formspree placeholder removal and stable API hostname |
| Main repository `public/catalog.html` | Historical charcoal/gold design with Inter and Playfair Display, repeated tagline and legacy price cards |

The standalone blue/gold catalog records DM Sans weights 300–800, sky blues `#C9D9FF`, `#B9CFFF`, `#98B7FF`, `#7A9CFF`, golds `#D4AF37`, `#E8C84A`, `#B8941F`, and white and soft-blue surfaces. `ao-logo.jpg` and `hero-launch.jpg` have identical bytes. The three social/bubble JPEGs also match one another, as do `logo-brand.png` and `logo-transparent.png`. The hero uses the logo file as both a backdrop and an in-content image. Recover the approved vector or highest-quality source and confirm the original wordmark, divider, feet and underline before changing placement or asset selection.

Tagline candidate for separate review: **Growth · Automation · Digital Transformation**. It appears in both catalog lineages and the standalone landing page. The founder-approved wireframes, brand master, approval record and historical screenshots remain unverified. The recovered source references above are the starting materials for the **AOAI Master UX & Brand Prototype**. Attach the founder-approved source and dated desktop/mobile captures before treating that prototype as authoritative.

## Storefront inventory and proposed work

The standalone Vite/React homepage includes a launch strip, sticky navigation, hero, company introduction, service cards, conditional public reviews, contact and discovery intake, review submission, closing CTA and footer. The static catalog adds industries and outcomes, Foundation/Growth/Scale, bundle pathways, retainers and print/PDF. The live homepage serves a different composition. Its source includes a process section, chat demo, Smart Sites, team, pricing, FAQ and contact.

1. Restore the approved storefront source in preview. Preserve working links, anchors, catalog printing and existing intake components. Capture public desktop/mobile screenshots before changes and capture the standalone historical candidate separately.
2. Remove dated launch messaging across banners, hero, catalog, metadata and footer after copy approval. Validate speed and results claims against evidence. Use the recovered blue/gold styles to align the nav, hero and catalog. Check contrast, weights, keyboard focus, mobile overflow, field labels, star selection and accessible success/error announcements.
3. Put discovery and service intent on the existing contact flow. Keep the catalog's commercial categories and distinguish what is included, optional or recurring. Validate Bronze/Silver/Gold scope, retainer service levels and flagship deliverables before editing commercial copy. Keep experimental offerings out of the public catalog until approved.
4. Set a consistent `www` canonical and sitemap after verifying the retained public routes, including `/ai-audit`. The live sitemap currently lists fragment URLs and the live HTML has a placeholder GA4 ID. Define first-party catalog and lead events, campaign attribution without contact data, consent settings and privacy copy. Defer ad tags until consent and account configuration are approved. Record mobile performance and accessibility baselines and compare them in preview.

## Historical storefront prices

| Group | Catalog entries |
| --- | --- |
| Foundation | Discovery Call free, Digital Presence Assessment $750, Lead Capture Optimization $2,500+ |
| Growth | Local SEO $3,000+, Website Enhancement $4,500+, Client Experience Automation $3,500+ |
| Scale | AI Concierge $5,000+, Full Website Rebuild $10,000+, AOAI Digital Ecosystem $18,500+ |
| Pathways | Bronze $2,500, Silver $5,000, Gold $10,000, AOAI Growth Partner $10,000 + $1,000/month |
| Retainers | Starter Support $500/month, Growth Support $1,000/month, Strategic Partner $1,500/month |

The flagship currently spans web strategy, SEO, lead funnels, automation, concierge and reporting. Evaluate scoped integration, permissions, auditability, release verification and managed monitoring as possible enterprise deliverables. Resolve overlap between the Digital Ecosystem package, Gold and the Growth Partner offer. The current main-repository pricing component lists Starter at $2,000 setup plus $250/month, Growth at $4,000 setup plus $500/month, and Enterprise by quote with monthly service starting at $1,000. Reconcile these terms with the historical catalog and founder-approved offers before a release.

## Forms and monitoring

The standalone contact and consultation flow uses `/api/public-inquiry`. Reviews use `/api/public-review`. Both API routes returned HTTP 204 for an OPTIONS preflight from `www`. Backend source shows origin filtering, validation and honeypots, Supabase persistence and best-effort Resend notification. Reviews enter moderation and public reviews are served through a separate curated JSON file. The standalone review UI silently drops failures and its checked-in JSON is empty. The live homepage's main-repo contact component instead uses a browser-side Supabase lead insert followed by a same-origin email request. Confirm the chosen preview bundle and relevant environments before the release. The local `.env.example` still points at a generated Vercel hostname.

The main repo documents a daily database health check at 09:17 UTC and a December 1 heartbeat read-back. The active deployment metadata references failure alerting. Current inbox delivery, live persistence, spam behavior, moderation and publication remain unverified. After test authorization, submit labeled contact, discovery and review records and correlate response, stored record, notification and review status. Verify failure feedback using controlled non-production conditions and inspect the scheduled heartbeat and alert history. Keep test reviews pending and genuine records intact.

## Capability evidence

PepScore Lab documents implemented workflow and document generation. Störk documents implemented connection flows in review and role-scoped data work, with production bootstrap pending in the December 1 record. Career Intelligence documents evidence ingestion, decision workflows and validated local persistence and access controls, with production proof gates pending. AOAI's existing inquiry and monitoring code provides additional integration and operational evidence. Verify delivery evidence and public wording for GLIE, ICOIE, BGMIE, GENESIS, AOAI Co-Founder, Scaffolding Farm and Revenue Leak Scanner before using them as client-facing claims. AI Site Manager and Managed Intelligence are documented future concepts.

## Rename and approval gates

1. Snapshot current Vercel project IDs, domain and redirect mappings, production deployment pointers, link settings, deploy hooks, scoped environment variable names and integration state. Verify repository rules and hooks and whether generated Vercel URLs have consumers. Vercel returned no project named `aoai-website` in the team, and GitHub organization discovery showed the existing standalone and main repositories.
2. Back up the full standalone working directory, including ignored files and `.git`. The current branch is `master`, five commits ahead of its local `origin/master` tracking reference. Check GitHub's actual branch tip with clean authentication. A credential-bearing origin was found and should be revoked or rotated by its owner before reuse.
3. After approval, rename the standalone repository in place and set a clean local origin. Rename the existing storefront project in Vercel under the same ID, preserve custom domain assignments and environment scopes, and verify the old generated aliases before relying on them. Move the local folder in place after closing watchers and compare branch, commit, tracking and file state.
4. Explicitly approve the storefront Git source correction and preview branch before changing Vercel wiring. Keep the current production deployment pinned during validation. Verify preview provenance, domains, API and review flows, indexed routes and analytics configuration. Require separate approval for production promotion. Record the old production deployment and settings as the rollback target. The main repository and its separate API project are excluded from the rename.

Founder decisions pending: authoritative wireframes and logo source, tagline, storefront Git remapping and rename sequence, commercial copy and price approvals, permission for labeled production submissions and inbox review, and release promotion. Add screenshot links, test evidence, performance and accessibility results, approved deltas and commit/deployment references to this case study as each milestone lands.

## December 14, 2026 — restoration preview checkpoint

Continued under Founder Away Mode from the recovered standalone source `b018913fb050f541c574c7ae9d98cffd294a4a34`. Targeted storefront restoration, accessible intake feedback, catalog intent routing, commercial copy cleanup and protected preview safeguards are implemented in the uncommitted working tree. Original image assets and catalog price sequence were verified unchanged against that commit.

The [Master UX & Brand Prototype](docs/phase-0/master-ux-brand.html) contains the recovered visual references and before/after captures. The [implementation report](docs/phase-0/implementation-report.md) records changes, 13 passing development checks, 11 passing preview checks, zero reported npm vulnerabilities and explicit verification limits. Historical captures and failed capture attempts remain preserved.

Protected preview: https://aoai-landing-9jzcsfavg-aoai.vercel.app — deployment `dpl_3GcLbK4kFD43SENet8ubNW2VjAXQ`. Seven authenticated HTTP checks passed, with only the expected Vercel toolbar addition to HTML. Sign-in protection remains enabled, preview submissions are disabled and noindex directives are verified. Production www still points to `dpl_83ivA168RpbUqqRnKYC3z6FTG1ut`. No production promotion, price revision, repository rename, main-repository edit or real submission was performed.

Use the consolidated [founder approval queue](docs/phase-0/approval-queue.md) for all outstanding decisions. Earlier discovery observations remain historical; current implementation and verification state is recorded in the checkpoint report and evidence.

## December 16, 2026 — approved storefront live

The founder accepted the protected preview as the official Phase 0 visual baseline and authorized production release and labeled submission tests. The [production verification report](docs/phase-0/production-release.md) records the live deployment, source commit, rollback point, device screenshots and form evidence. Automatic Git connection, independent Supabase and moderation read-back, email delivery and the latest monitoring heartbeat are tracked there.

At closeout the founder confirmed successful live form use and direct delivery to the designated inbox. This confirmation is recorded separately from the independently observed browser results and API save acknowledgments. Existing production test IDs are used for follow-up database verification.

The closeout check reconfirmed the approved storefront and separate API deployment pointers, the existing daily monitoring schedule, and rendering of a curated review fixture in isolation. The [closeout record](docs/phase-0/production-release.md#infrastructure-closeout) contains current statuses and the dependencies for formal sign-off.

The production API project reference matched MISC. Independent read-back confirmed the scheduled heartbeat, both persisted leads, and the pending test review. The approved standalone repository was reconnected on `master` with automatic domain assignment disabled. Both production domains continued serving the approved storefront deployment.
