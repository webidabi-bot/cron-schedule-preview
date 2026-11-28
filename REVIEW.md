# v0.1 local review

Standalone cron planning tool. This document records the v0.1 review scope and limitations.

The next-run matching core was separated from the job workbench. Portal shell, registry APIs, local storage, runtime controls, job commands, histories, and systemd handling are absent. Strict numeric grammar and a bounded UTC calendar search replace the permissive field parsing and minute-by-minute local-time search.

## Try it

Preview a daily expression from a fixed UTC date, then try weekday and step expressions. Try an extra command field, invalid range, zero step, leap day, and February 31. Invalid expressions should clear results and display an error; sparse schedules should show the eight-year limit.

## Verification

Six automated test groups passed for strict field grammar/count/ranges, list/range/step expansion, Sunday aliases, strict future minute boundaries, UTC daily schedules, leap-day matches beyond one year, no-match dates, day-of-month/day-of-week semantics, real date validation, start/count limits, and DST-independent UTC results.

Browser checks cover UTC results, invalid extra-field feedback, clearing stale results, leap-day partial previews, impossible-date messages, examples, no network requests during calculation, and mobile width.

## Limits

Numeric five-field subset only; UTC only; next ten results within eight years. No scheduler integration or guarantee of execution. Wildcard-based day rules and unsupported syntax are documented in the README and interface.
