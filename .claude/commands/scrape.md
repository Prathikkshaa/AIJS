# /scrape - Find and rank new jobs

Run the **job-scraper** skill to search for new roles across Prathikkshaa's four tracks and rank them by fit. Follow the full workflow in `.claude/skills/job-scraper/SKILL.md`, using the queries, locations, and seniority rules in `.claude/skills/job-scraper/search-queries.md` and the watch-list in `.claude/skills/job-scraper/target-companies.md`.

`$ARGUMENTS` is an optional focus:
- empty → balanced default (Track 1 People/HR-Analytics + Track 3 Data/BI across all locations, plus Track 4 Founder's-Office remote)
- a track name, e.g. `people analytics`, `hr tech`, `data analyst`, `founder's office`
- a city, e.g. `bengaluru`, `chennai`, `coimbatore`, or `remote`
- `startup` → Tracks 2 + 4 plus the startup watch-list
- `broad` → every track × every location (run sparingly — keep LinkedIn volume low)

## What to do

1. Load state: `job_scraper/seen_jobs.json` (create `{"seen": {}}` if missing) and `job_search_tracker.csv`.
2. Run the LinkedIn CLI from the `.agents` directory for the selected tracks × locations. Include both remote and hybrid coverage:
   ```bash
   cd .agents
   bun run skills/linkedin-search/cli/src/cli.ts search -q "<query>" -l "<location>" --jobage 14 --limit 15 --format json
   # for remote: add --remote remote ; for hybrid: add --remote hybrid
   ```
   Run sequentially, back off on rate-limit errors.
3. Check the company career-page watch-list (`target-companies.md`) with WebSearch/WebFetch for in-scope open roles.
4. Deduplicate against `seen_jobs.json` and the tracker. Tag each new role: **track**, **fit** (High/Med/Low), **city + mode**, **seniority** (in-band vs `[STRETCH — senior]`).
5. Store all fetched roles in `seen_jobs.json`.
6. Present new roles grouped by track, ranked by fit then track priority, in the table format from SKILL.md Step 6. Give 2–3 bullets per High-fit role.
7. Ask if the user wants to `/apply` to any (by number). Never auto-apply.

**Rules:** never fabricate a posting; show everything but tag it (no hard location filter); keep LinkedIn volume low (personal use, ToS); only open positions.
