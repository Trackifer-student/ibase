# Advanced assessments and interview probing — December 3, 2026

## Validated gaps and implemented changes

The existing DCF challenge already had six multi-step items, optional written reflection and strict select-all scoring. Interview practice already offered two follow-up text areas and a material-error override. These were extended, not described as absent.

Twelve new original Analyst Challenge items: six linked Atlas Industrial DCF tasks, three Beacon Services mixed-financing acquisition tasks and three Cedar Manufacturing LBO tasks. Each has six coherent authored parameter versions. DCF tasks test linked operating forecasts, collection delays, an explicitly nonrecurring after-tax supplier rebate, terminal normalization, valuation dates, common-equity claims, model repair and a coherent growth/margin downside. Acquisition tasks include both share issuance and after-tax interest, solve break-even synergies and distinguish EPS from value. LBO tasks include fees/minimum cash, dated equity returns and fixed-debt downside amplification.

Module challenges prioritize these cases. Mixed exams retain module breadth. Related case items share one parameter version per attempt; all inputs are supplied on each item, and answers are scored independently. Case variant history is recorded for related items so a later module attempt remains coherent. Existing questions and IDs remain available in the bank. Updated challenge best scores use hard-v3, preserving and separately labeling earlier hard-v2 scores. Review now includes the learner’s optional written reflection alongside explanations; reflection is not machine graded or presented as proof of mastery.

Twelve existing core interview questions now have 24 authored probes with benchmark reasoning, three review checks each and a specific material-error example. Prompt areas appear before reveal; guides appear only after reveal. A guided question needs at least 75% main-answer coverage, every guided follow-up self-reported covered and no material error to meet its review threshold. Critical errors override all coverage. Unguided questions keep their existing reflection prompts and base rubric. Mock summaries and review-queue wording distinguish main and follow-up coverage.

## Validation

All automated tests, lint and production build pass. New independent calculations cover six versions of each numerical case, nonrecurring terminal exclusions, mixed acquisition funding, omitted LBO uses, coherent question selection/retries and follow-up/material-error threshold logic. Local browser checks completed a 6/6 DCF case, verified end-only answer explanations and written reflection, and saw a different case version on retry. Interview UI stayed in review after 100% main coverage with missing follow-ups, met threshold after follow-up checks, then returned to review after a material-error flag. At 390px, no page overflow. The existing bundle-size warning remains.

## Scope limits

This pass strengthens DCF, M&A and LBO module challenges and 12 interview questions; it does not rewrite every assessment or benchmark every interview item. Self-reported follow-up coverage is not independent grading. The short DCF supplies a sustainable terminal base as a teaching assumption; a real model needs additional economic validation. No paid AI, accounts, providers, cloud schema changes or fabricated credentials/review were added. Existing free/local-first learning, backup and optional sync remain in place.
