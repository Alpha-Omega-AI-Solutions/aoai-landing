# Phase 0 founder decisions

Updated December 14, 2026 after explicit founder production approval. [Authorization and rollback record](production-release.md). The earlier queue is preserved in [history](evidence/approval-queue-before-production.md).

December 16 update: production is live. The [production verification report](production-release.md) records remaining access and source connection issues.

## Approved and executing

- The reviewed preview is the official Phase 0 UX baseline, including original branding, typography, colors and existing catalog/pricing.
- Commit and preserve the source and case study; correct the storefront Git source without renaming projects or repositories.
- Deploy the approved implementation to apex/www with production forms enabled.
- Perform labeled contact, consultation and review tests, verify persistence and email delivery wherever access permits, and keep test reviews unpublished.
- Verify production routes, mobile behavior, SEO, availability and monitoring; capture desktop/tablet/mobile evidence.

## Deferred to subsequent iterations

| Item | Boundary |
| --- | --- |
| Pricing, packages and flagship scope | Preserve current approved prices and catalog categories. No reassessment or restructuring in this release. |
| Coordinated project rename | Deferred. Keep aoai-landing, ao-ai-solutions and their repositories separate under current names. |
| Portfolio and future platform features | No expansion in this release. |
| Tagline changes and new high-resolution brand sources | Current approved experience remains; new wording or reconstructed assets need separate review. |
| Privacy and optional tracking | Privacy policy ownership, retention, consent configuration and analytics destinations remain future decisions. No ad campaigns, new paid services or optional tracking activated. |
| Exposed legacy Git credential | Owner rotation remains necessary. Clean authenticated Git transport will replace the credential-bearing local URL; no credential value is copied to source or evidence. |

No additional confirmation is required for the explicitly authorized production release and tests. Genuine production blockers and verification limits belong in the final release report.
