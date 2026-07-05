---
name: job-scraper
description: >
  Searches Indian job listings (LinkedIn public API + company career pages) for positions
  matching Prathikkshaa's four tracks. Deduplicates across runs and ranks by fit.
  Triggers on: job scrape, find jobs, search jobs, new jobs, job search, scrape jobs, /scrape
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(cd .agents *), Bash(bun run *), WebFetch, WebSearch, Agent, AskUserQuestion
---

# Job Scraper (India)

Searches jobs for **Prathikkshaa R** across four tracks and three cities + remote, using the
`linkedin-search` CLI as the primary engine and company career pages as a high-signal supplement.

## Invocation

- "Find new jobs" / "Scrape for jobs" / "Any new roles?" / "/scrape"
- Optional focus argument: `/scrape people analytics`, `/scrape bengaluru`, `/scrape startup`, `/scrape broad`

---

## Execution Steps

### Step 0: Load State & Config
1. Read `job_scraper/seen_jobs.json` (create `{"seen": {}}` if missing).
2. Read `job_search_tracker.csv` for already-applied company+role pairs.
3. Read `search-queries.md` (this directory) for the track queries and locations.
4. If the focus argument names a track/city/theme, select the matching subset. Default (no focus):
   run **Track 1 + Track 3** across all locations plus **Track 4 Remote** (a balanced default —
   strongest track + high-volume backup + the stretch roles). `broad` runs everything.

### Step 1: Search via LinkedIn CLI
Run searches from the `.agents` directory. **Keep volume low** — run sequentially, cap with `--limit`:

```bash
cd .agents
bun run skills/linkedin-search/cli/src/cli.ts search -q "<query>" -l "<location>" --jobage 14 --limit 15 --format json
```

- Iterate the selected tracks' queries × the locations from `search-queries.md`.
- For Remote queries, add `--remote remote`. For city hybrid coverage, add `--remote hybrid`.
- Parse the JSON array (id, title, company, location, date, url) from each run.
- If a run errors (rate-limit/JSON on stderr), back off and continue with the next query — do not hammer.

### Step 2: Company Career Pages
Read `target-companies.md`. For each company (respect any focus filter), run one targeted
`WebSearch` against its careers page using the patterns in `search-queries.md`. `WebFetch` only the
promising hits to confirm title, location, and that the role is open. This is lower-volume, higher-signal.

### Step 3: Fetch Detail (selective)
For high-potential LinkedIn hits, get the full posting:
```bash
bun run skills/linkedin-search/cli/src/cli.ts detail <id> --format plain
```
Don't fetch detail for every result — pre-filter on title/company first.

### Step 4: Quick Fit Assessment + Track Tag
For each new job, assign:
- **Track:** which of the four it belongs to (People/HR-Analytics, HR-Tech/Product, Data/BI, Founder's-Office/BizOps).
- **Fit:** High (core skills + strong-track), Medium (adjacent), Low (significant gaps).
- **Mode/City:** Remote / Hybrid / Onsite + city.
- **Seniority:** entry / junior / associate / analyst = in-band. Senior/lead/principal/manager+ = **stretch** — keep visible but tag `[STRETCH — senior]` and rank below in-band roles. Never drop silently; she may still want to see them.
Apply the track priority from `search-queries.md` when ranking ties: Track 1 > Track 2 > Track 4 > Track 3
for *differentiation*, but a High-fit Track 3 role still outranks a Low-fit Track 1 role. Fit first, then track.

### Step 5: Deduplicate & Store
Add every fetched job (new or skipped) to `seen_jobs.json`:
```json
{ "seen": { "<url_or_company_title_key>": {
  "title": "...", "company": "...", "url": "...", "location": "...",
  "track": "...", "mode": "...", "first_seen": "YYYY-MM-DD",
  "fit": "high/medium/low", "status": "new/skipped/evaluated" } } }
```
Present only jobs NOT already in `seen_jobs.json` or the tracker.

### Step 6: Present Results
Sort by fit (High first), then by track priority. Group under track headers:

```
## New Job Matches — YYYY-MM-DD

Found X new roles (Y high, Z medium). Tracks: N1 People-Analytics · N2 HR-Tech · N3 Data/BI · N4 Founder's-Office

### 🟢 People / HR Analytics
| # | Fit | Title | Company | City / Mode | Posted | Link |
|---|-----|-------|---------|-------------|--------|------|
| 1 | High | ... | ... | Bengaluru / Hybrid | ... | [Link](...) |

(repeat per track that has results)

### High-match highlights
For each High-fit job: 2-3 bullets — why it matches, key requirements to verify, any red flags.
```
Then ask: "Want me to evaluate any in detail? Give me the number(s)." Picking a number runs the
`job-application-assistant` fit evaluation, then `/apply` if approved.

### Step 7: Update Tracker (optional)
If the user decides to apply, append a row to `job_search_tracker.csv` (set `source` to `linkedin` or `career-page`).

---

## Important Rules
1. **Never fabricate postings.** Only present jobs returned by the CLI or found via real WebSearch/WebFetch.
2. **Respect deduplication.** Always check `seen_jobs.json` AND `job_search_tracker.csv`.
3. **Show everything, tag everything.** No hard location filter — but label each role's city + mode so the user can weigh convenience. Flag roles that require relocation only as a note, not a filter.
4. **Only open positions.** Drop expired/closed postings.
5. **Keep LinkedIn volume low.** Sequential runs, `--limit`, back off on rate-limit. Personal use only (ToS).
6. **Company pages are worth the effort.** They're the user's highest-rated source — don't skip Step 2.
