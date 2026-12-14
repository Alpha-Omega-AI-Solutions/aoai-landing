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

Production verification results will be appended after release, including database row IDs for labeled tests, delivery evidence, moderation status, and explicit limits. Test reviews must remain pending and absent from the public review feed. Genuine customer records must not be modified.
