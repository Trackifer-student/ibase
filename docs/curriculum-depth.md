# Curriculum depth pass

Responds to Zach's request to deepen every lesson and remove the inline “Your lesson notebook” panel.

- Adds topic-specific reasoning and applications to all 286 curriculum lessons and nine AI lessons. Existing lesson IDs, routes, practice and completion steps remain. Accounting lessons receive additional worked examples; Taxes & Deferred Taxes is substantially rewritten with book/current/deferred/cash distinctions, two-year DTL reversal, DTA recoverability and changed-case practice.
- Removes the inline notebook component and its sidebar layout. The existing Notes button, saved notes, backup and sync remain.
- Tax references are linked with an update date and an explicit AI-assistance/no-independent-banker-review statement. Northstar examples are fictional teaching cases.
- Content changes invalidate incompatible unfinished-step drafts through the existing lesson signature check, preventing answers from being restored into a different question. Completion records and saved notes are retained.

Validation: 54 tests pass; lint and production build pass. Coverage checks require exactly one expansion per non-tax lesson, teaching before practice, retained completion ordering, and a separately derived deferred-tax assessment answer. Assistant tests locate the practice step by type so added teaching does not weaken hint-only checks. Local browser verification confirms deeper tax text, retained Notes, removed inline notebook and no horizontal overflow at 390px.

This is an expansion of the existing curriculum, not an independent professional review or evidence of interview readiness. Existing assessments have been retained; the new explanations do not claim that lesson completion demonstrates mastery. Further review of advanced accounting conventions and individual lesson clarity remains useful.
