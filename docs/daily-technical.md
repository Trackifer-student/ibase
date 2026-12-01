# Daily technical question

Adds one daily interview-style technical prompt to the homepage for new and returning users. Rotates deterministically through the existing technical interview bank, interleaving Accounting, Corporate Finance, Valuation, DCF, M&A, LBO and Markets. Behavioral prompts and assessment-quiz questions are excluded. The finite bank cycles after every eligible question has appeared; no generated question or paid AI service is used.

The day is the device's local calendar date. A local-midnight timer, minute check and focus/visibility refresh handle open tabs. Topic selection uses calendar-day ordinals rather than elapsed local hours, avoiding daylight-saving drift. No missed-day penalty, timer pressure, XP award or readiness score.

Users write a response, reveal the benchmark and key points, consider a follow-up and open the same question in interview practice. The latest daily response and reveal state use the existing activity-draft storage, backup and optional sync. They restore only when both the local day and content signature match. This is not a historical daily journal; the latest attempt replaces the prior daily record. Storage failures retain the in-memory response and show a copy-before-leaving message. Privacy's learning-data list now explicitly includes daily technical responses.

Validation: 59 tests, lint/build. Tests cover local day boundaries, DST-safe ordinal differences, invalid dates, deterministic and topic-varied rotation, no duplicates across a bank cycle, changed-day/content invalidation and backup/merge preservation. Browser verified answer entry, benchmark display, response/reveal restoration after reload, linked interview practice and 390px layout without overflow.
