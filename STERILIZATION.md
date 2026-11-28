# v0.1 clean snapshot audit

Prepared 2026-11-29. Local release candidate; not published.

## Scope and findings

Reviewed application source, HTML, CSS, examples embedded in the interface, tests, package metadata, documentation, ignore rules, and original local extraction history.

- No private names, internal domains, machine paths, credentials, tokens, private schedules, or source-system identifiers found in the release files.
- Original local history and clean snapshot secret scans passed.
- Interface examples are generic cron expressions. Tests use synthetic dates and expressions, including invalid values for validation checks.
- No portal shell, registry APIs, fixed identities, runtime controls, job commands, job histories, systemd configuration, Git automation, service integrations, or deployment permissions included.
- No runtime or development package dependencies, external assets/fonts, analytics, application data requests, browser persistence, uploads, or background execution.
- Calculations use only the entered expression and UTC start time. User input is rendered as text, not HTML, and never interpreted as a command.

## Snapshot boundary

Only explicitly selected source, tests, and documentation files were copied. Browser logs, screenshots, temporary artifacts, caches, dependencies, inherited Git history, hooks, and remotes are excluded from the source archive. Fresh local history uses a neutral contributor identity.

## Verification

Six automated test groups passed for strict grammar and field bounds/count, lists/ranges/steps, Sunday aliases, strict future minute boundaries, UTC calculations, leap-day and impossible-date cases, day matching, date/count limits, and DST independence. JavaScript syntax checks and secret scans passed.

Browser verification on the review checkout covered UTC output, invalid extra-field feedback, stale-result clearing, leap-day partial results, no-match messages, examples, no requests during calculations, and mobile width. Executable source in this snapshot is byte-identical to that tested checkout.

## Publication boundary

Nothing has been published from this snapshot. No distribution license has been selected; add the chosen license before publication. This audit applies to the reviewed files; later changes require review.
