# AOAI Phase 0 restoration checkpoint

December 16 update: the founder approved this preview as the official UX baseline. The [production verification report](production-release.md) records the live release, rollback point and subsequent evidence. The December 14 preview checkpoint is preserved below.

December 14, 2026. Source checkpoint: `b018913` in the standalone `aoai-landing` working tree. Changes remain uncommitted so existing history and prior work are preserved. See [discovery](../../PHASE-0-DISCOVERY.md), [visual prototype](master-ux-brand.html) and the single [approval queue](approval-queue.md).

**Protected review preview:** https://aoai-landing-9jzcsfavg-aoai.vercel.app (Vercel sign-in required). Deployment `dpl_3GcLbK4kFD43SENet8ubNW2VjAXQ` is READY, with no production aliases. Forms are intentionally paused.

## Implemented for review

The existing React storefront and static catalog remain intact. Dated launch messaging and unsupported quantitative outcome claims were replaced with active commercial service wording. Foundation, Growth, Scale, packages and numeric prices remain. Catalog calls to action now carry the selected service into the existing consultation form; printing and local navigation are preserved.

Original logo files and DM Sans remain. Targeted changes improve font weight, contrast, focus visibility, spacing, mobile navigation and narrow-screen CTA wrapping. The official gold hero asset is visible again. No logo reconstruction or new UX framework was introduced. The recovered historical design is a candidate baseline pending founder review, not proof of a recovered formal approval record.

Contact and review fields now have connected labels, autocomplete and backend-aligned length constraints. Reviews support keyboard radio selection. Both forms require an affirmative API success result, retain user input on failure, announce and focus feedback, and guard duplicate pending submissions. API infrastructure was preserved. Preview builds visibly pause submission and also guard programmatic submit events.

Canonical URLs, sitemap, social image dimensions and metadata are consistent with the retained www domain and actual assets. Preview HTML and robots directives prevent indexing; preview packaging adds noindex response headers, MIME sniffing protection and a referrer policy. The `/ai-audit` production route remains a release decision. No optional analytics or ad collector was activated without configuration and privacy decisions.

Vite was upgraded from 5 to 7.3.8 and the React plugin to 5.2.0 to resolve development dependency advisories. Existing browser build targets are explicitly retained. Use the configured Node 24 runtime (Vite 7 requires Node 20.19+ or 22.12+). The recorded npm audit reports zero known vulnerabilities; this is not a complete security assessment.

## Validation and limits

| Check | Evidence/result |
| --- | --- |
| Development browser suite | 13 passed, 1 preview-only test skipped; [report](evidence/development-tests.json). |
| Built preview browser suite | 11 passed, 3 production-form mock tests skipped; [report](evidence/preview-tests.json). |
| Responsive and automated accessibility | Home and catalog at widths 320, 390, 768 and 1440; no tested horizontal overflow or axe WCAG A/AA violations. Per-page JSON includes incomplete checks for manual follow-up. |
| Form behavior | Mocked failed/network/non-JSON responses, successful responses, keyboard rating and duplicate request guards. Preview attempted programmatic submission produced no POST. All live submission requests were blocked in tests. |
| Visual record | Desktop/mobile original production, recovered source and restored screenshots retained in evidence. [Manifest](evidence/source-integrity.json) records hashes and capture timestamps. |
| Dependency audit | [npm evidence](evidence/dependency-audit.json): zero known advisories after toolchain upgrade. |
| Source integrity | [Manifest](evidence/source-integrity.json) compares original asset bytes and catalog price sequence with Git HEAD. |
| Remote preview read-back | Seven authenticated HTTP checks passed. JS/CSS, robots, sitemap and review JSON are byte-identical to the tested build; HTML differs only by Vercel's appended feedback toolbar. [HTTP evidence](evidence/preview-http-checks.json). |
| Protection and production | Unauthenticated preview request redirects to authentication (302). Existing SSO remains enabled; www still points to the original production deployment. [Verification record](evidence/preview-verification.json). |
| Build size | JavaScript 176,240 bytes / 54,138 gzip; CSS 1,774 bytes / 791 gzip. [Artifact metrics](evidence/build-metrics.json); runtime performance score not measured. |

Tests used headless Microsoft Edge on Windows. Other engines, real assistive technology, field performance and the complete production delivery lifecycle remain unverified. Gradient and decorative-layer contrast produce automated incomplete checks; selected text was manually checked against gradient endpoints and changed to navy where needed (navy on the darkest blue endpoint is approximately 6.03:1). This does not establish full WCAG conformance. Screenshots are evidence of the implementation, not new founder approval.

The baseline capture log retains interrupted attempts. Subsequent screenshots are present and individually hashed; the manifest distinguishes capture timestamps from source and production references. No baseline artifact was silently replaced to conceal failed attempts.

## Preview and release safeguards

Run `npm run build:preview`, then the preview tests with `AOAI_TEST_PREVIEW=1` and `PLAYWRIGHT_CHANNEL=msedge`. `node scripts/prepare-preview.mjs` accepts only the noindex preview build and copies static output into a new temporary directory with the existing Vercel project IDs. It excludes Git metadata, environment files and internal case-study documents from upload. The CLI can deploy that directory using `--prebuilt --target=preview`; never promote it directly because submissions are intentionally compiled off.

Production must be separately built, tested and explicitly approved. The live production pointer, domains, Git wiring, environment configuration, API and customer records remain untouched. Authenticated MCP content fetching returned 403, so CLI read-back was used; the CLI automatically generated an automation bypass credential for its requests. Its value was not printed or copied into evidence, and existing sign-in protection remains enabled. The previously identified source mismatch must be resolved before routine Git-driven releases. Real Supabase persistence, email receipt, moderation and current scheduled monitoring need the labeled test authorization recorded in the approval queue.

## Resume checkpoint

Implementation, local verification and protected preview upload/read-back are complete. Deployment and unchanged production references are recorded in `evidence/preview-verification.json`. All work is retained for founder review through the single approval queue. No new source commit was created; the review preview is built from this documented working tree. Future account portals, client operations and ecosystem consolidation remain outside this phase.
