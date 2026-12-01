# Privacy Policy revision

Expands the previous short policy to fifteen numbered sections using the same contents, print and responsive layout as Terms. Reuses the public GitHub Issues contact previously approved by Zach, explicitly warning against posting personal or security-sensitive information.

Checked against source: progressStorage/account caches; backup allowlist; optional CloudProgress Google scopes and merge/resume/sign-out behavior; browser Supabase session setup; activity drafts including notes, unfinished answers, recruiting and themes; local grading; assistant request fields, practice-mode substitution, memory-only chat and IP/date-derived rate-limit key; configured Cloudflare analytics beacon; database account ownership policy. This is a documentation update, not a change to these data flows or a live infrastructure security audit.

Corrections and clarifications: Google identity information may include a display name/profile image; local device data is distinct from hosting metadata; synced notes and unfinished answers can leave the device; sign-out and clearing one device do not delete cloud progress; manually pasted notes in an assistant question are part of that request; practice mode does not forward the student question/history to the AI model. Provider operational records are distinguished from application chat history. No invented retention period, automatic cloud deletion, privacy certification or private support channel.

Primary references consulted December 1, 2026:
- https://developers.cloudflare.com/workers-ai/platform/data-usage/
- https://developers.cloudflare.com/web-analytics/about/
- https://www.cloudflare.com/web-analytics/
- https://supabase.com/changelog.md and https://supabase.com/docs/guides/auth/sessions
- https://supabase.com/privacy
- https://policies.google.com/privacy
- https://www.ftc.gov/business-guidance/privacy-security

Limitations: AI-assisted drafting, not lawyer review or a compliance certification. Provider dashboard retention/logging configurations and legal arrangements were not independently audited. Children's privacy applicability, jurisdiction-specific notices/rights, legal bases and a dedicated private request channel merit qualified review for the actual audience and operator. Policy states what the current app can do rather than claiming that wording establishes compliance.

Validation: 57 tests, lint and build; mobile at 390px without overflow; fifteen contents anchors target rendered sections; Terms/Privacy cross-links retained. Print CSS supplied; actual printer/PDF output not visually inspected.
