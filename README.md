# Cron Schedule Preview

A browser-only planning tool for numeric five-field cron expressions. Validate an expression and preview its next occurrences in UTC. No jobs are installed or executed, and no scheduler or service is contacted.

**v0.1 clean release candidate. Not published; select a distribution license before publication.**

## Run locally

Serve this folder over HTTP, for example with Python 3:

```sh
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
