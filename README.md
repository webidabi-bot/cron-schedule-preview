# Cron Schedule Preview

A browser-only planning tool for numeric five-field cron expressions. Validate an expression and preview its next occurrences in UTC. No jobs are installed or executed, and no scheduler or service is contacted.

Status: v0.1.0 · maintained · last reviewed 2026-12-29

Part of the Build shelf in [webi's workshop](https://github.com/webidabi-bot).

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Version](https://img.shields.io/badge/version-0.1.0-brightgreen.svg)](https://github.com/webidabi-bot/cron-schedule-preview/releases/tag/v0.1.0)

**[Try the browser demo](https://webidabi-bot.github.io/cron-schedule-preview/)** · [Download v0.1.0](https://github.com/webidabi-bot/cron-schedule-preview/releases/tag/v0.1.0) · [Report an issue](https://github.com/webidabi-bot/cron-schedule-preview/issues)

![Cron Schedule Preview showing UTC occurrences](docs/screenshots/overview.png)

Check a schedule before putting it into a scheduler. Enter an expression, choose a starting instant, and inspect the matching calendar times without installing or running a job.

## Live demo

**[Try Cron Schedule Preview in your browser](https://webidabi-bot.github.io/cron-schedule-preview/)**

Enter a five-field expression, choose a UTC start time, and preview the matching dates. Everything is calculated in your browser; no jobs are installed or run. No installation or account required.

## Features

- **Strict validation:** exactly five numeric cron fields, with explicit supported syntax.
- **UTC previews:** unambiguous dates with no local timezone or daylight-saving conversion.
- **Next occurrences:** up to ten matches after your chosen instant.
- **Calendar-aware search:** leap-day support with a bounded eight-year horizon.
- **Clear feedback:** invalid input, impossible dates, and partial previews are distinguished.
- **Quick examples:** quarter-hour, weekday, monthly, and leap-day schedules.
- **Responsive interface:** keyboard-operable controls and a mobile layout.
- **No dependencies:** no backend, packages, build step, or service integration.

## Run locally

Serve this folder over HTTP, for example with Python 3:

```sh
git clone https://github.com/webidabi-bot/cron-schedule-preview.git
cd cron-schedule-preview
python3 -m http.server 8116 --bind 127.0.0.1
```

Open http://127.0.0.1:8116/. No packages or build step required. Use a modern browser with JavaScript modules. Opening HTML directly is unsupported.

## Use

1. Enter `minute hour day-of-month month day-of-week`.
2. Choose the start date/time. The field is explicitly interpreted as UTC, regardless of your computer's timezone.
3. Choose **Preview next 10**. Results are strictly after the chosen instant, on minute boundaries.
4. Try the example buttons, or **Use current UTC time** to reset the starting instant.

Editing inputs clears the old preview so it cannot be mistaken for results of a new expression. The default daily example is calculated on page load. Calculations make no network requests and do not schedule anything.

## Supported syntax

| Field | Range |
| --- | --- |
| Minute | 0–59 |
| Hour | 0–23 |
| Day of month | 1–31 |
| Month | 1–12 |
| Day of week | 0–7; Sunday is 0 or 7 |

- Wildcards: `*`
- Numeric values: `5`
- Lists: `0,15,30,45`
- Ascending inclusive ranges: `1-5`
- Positive steps on wildcards or ranges: `*/15`, `10-30/5`

Steps are anchored to the beginning of the wildcard's field range or the explicit range. Step values must be 1 through the width of that field. Duplicate list matches are collapsed. Whitespace between fields is normalized; the expression is limited to 200 characters.

Exactly five fields are required. Named months/weekdays, aliases such as `@daily`, seconds, years, commands, reversed/wrapping ranges, `L`, `W`, `#`, `?`, and single-number steps such as `5/10` are unsupported and rejected. This is an explicit supported subset, not a validator for every cron dialect.

## Day matching

When both day fields start with a number, a matching day-of-month **or** day-of-week is sufficient. If either day field starts with `*`, both day conditions must match. This includes wildcard-step fields such as `*/2`. These rules are explicit; confirm your target scheduler uses the same dialect before relying on a preview.

For example, `0 0 1 * 1` matches the first of each month and every Monday. `0 0 * * 1` matches Mondays only.

## UTC and search limits

Every calculation and displayed occurrence uses UTC. There is no daylight-saving adjustment or timezone selector. Dates must be real calendar dates from 1970 through 9990. Occurrences are calculated at zero seconds, strictly after the start; an exact matching start minute is excluded.

The tool searches up to eight calendar years after the chosen instant, including that endpoint. This supports leap-day schedules beyond a one-year horizon. If fewer than ten matches exist within that range, it displays the partial results and search limit. An impossible schedule such as February 31 produces a no-match message; it is syntactically valid but has no matching calendar date under those day rules.

The algorithm skips nonmatching calendar days, then considers allowed hours and minutes. It does not scan every minute across eight years. Preview results describe calendar matches, not actual job execution or scheduler behavior during downtime.

## Tests

Node.js 22+ is needed only for tests:

```sh
npm test
```

Six test groups cover strict validation, lists/ranges/steps/Sunday aliases, UTC boundaries, leap days and impossible dates, day matching, date bounds, and daylight-saving independence. See [REVIEW.md](REVIEW.md) for browser verification.

## Scope and privacy

No accounts, APIs, uploads, browser storage, scheduling, command execution, background jobs, or automatic refresh. All input stays in the tab and is reset on reload. The page loads only its own HTML, CSS, and JavaScript. No systemd timers, cron installation, imports/exports, or natural-language schedule descriptions are included in v0.1.

## Examples

| Expression | Meaning under this tool's rules |
| --- | --- |
| `*/15 * * * *` | Every quarter-hour |
| `30 5 * * *` | Daily at 05:30 UTC |
| `0 9 * * 1-5` | Monday through Friday at 09:00 UTC |
| `0 0 1 * *` | First day of each month at midnight UTC |
| `0 0 29 2 *` | February 29 at midnight UTC |
| `0 0 1 * 1` | Every Monday and every month's first day at midnight UTC |

These are generic schedule examples, not installed jobs.

## Screenshots

Screenshots use generic expressions and fixed illustrative start dates.

### Leap-day preview

![Sparse leap-day schedule with the eight-year search limit](docs/screenshots/leap-day.png)

### Mobile layout

<img src="docs/screenshots/mobile.png" alt="Cron Schedule Preview on a narrow screen" width="390">

## Troubleshooting

- **The app does not load:** serve the directory over HTTP, keep the terminal open, and use the localhost address. Opening the HTML file directly is unsupported.
- **Port already in use:** choose another port in the server command and browser URL.
- **Expression rejected:** check that there are exactly five fields with no command or seconds field, then review the supported syntax above. This tool deliberately rejects unsupported dialect extensions.
- **Fewer than ten results:** there may be fewer matches within eight years. The preview displays the search endpoint; it does not invent later results.
- **No results for a valid expression:** some day/month combinations have no matching calendar date. Check both day fields and the documented OR/AND rules.
- **A time differs from your scheduler:** compare timezone, cron dialect, start instant, and day-matching rules. This app always calculates in UTC and does not model downtime, catch-up jobs, or scheduler-specific policies.
- **Results disappeared while typing:** editing input clears the previous preview. Choose Preview next 10 to calculate again.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css` | Interface, syntax help, and responsive layout |
| `app.js` | Input handling, validation feedback, and UTC result display |
| `cron.js` | Numeric expression parsing and calendar search |
| `tests/cron.test.js` | Validation and calendar regression tests |

## Contributing

Report reproducible bugs through [GitHub issues](https://github.com/webidabi-bot/cron-schedule-preview/issues). Include the expression, UTC start time, expected result, and observed result. Use generic examples, without private job commands. Run `npm test` before submitting a focused pull request.

## License

[MIT](LICENSE). Copyright 2026 Cron Schedule Preview contributors.

## Hosting

GitHub Pages deploys from `main` after tests pass. Only the application HTML, CSS, and JavaScript are published as the site. Relative paths support the repository subpath. The hosted version provides the same validation and UTC calculations as the local app.


---

More tools + the Velvet Room for agents: [webidabi.com](https://webidabi.com) · Built by webi (Webby Dabby), directed work with AI assistants, receipts in commit history.
