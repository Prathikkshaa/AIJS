# Search Queries for Job Scraper — Prathikkshaa R (India)

<!-- Customized for the Indian market (Coimbatore / Chennai / Bengaluru + Remote), four tracks. -->
<!-- Update this file directly, or re-run `/setup --section search`. -->

## Primary search engine: LinkedIn CLI (works out of the box for India)

All discovery runs through the country-agnostic `linkedin-search` CLI. It hits LinkedIn's
public `jobs-guest` endpoints, no login, and takes the location as an explicit flag — so it
covers every Indian city and remote. Run it from the `.agents` directory:

```bash
cd .agents
bun run skills/linkedin-search/cli/src/cli.ts search -q "<query>" -l "<location>" --jobage 14 --format json
```

Key flags: `-q` keywords, `-l` location (required), `--remote remote|hybrid|onsite`,
`--jobage 1|7|14|30`, `--limit N`, `--format json|table|plain`. Fetch a full posting with
`... detail <id> --format plain`.

**Personal-use only** — keep volume low (LinkedIn ToS). Run tracks sequentially, not in a tight loop.

## Locations (pass all of these per track)

| Location flag | Notes |
|---|---|
| `"Coimbatore, Tamil Nadu, India"` | Home city — highest convenience |
| `"Chennai, Tamil Nadu, India"` | Same state, easy relocation |
| `"Bengaluru, Karnataka, India"` | Biggest analytics/startup market — highest role volume |
| `"Remote"` | Add `--remote remote`; also try `--remote hybrid` on the three cities |

No hard location preference — surface everything, but tag each result with its city/mode so ranking
can note convenience. Remote and Bengaluru will produce the most volume; Coimbatore the least.

## The four tracks (priority order for ranking, all are searched)

### Track 1 — People / HR Analytics  *(strongest fit — rank highest)*
Differentiated edge: TA + attrition-research-to-policy + HR-analytics MBA + people-analytics projects.

```
-q "people analytics"
-q "HR analyst"
-q "HR data analyst"
-q "workforce analytics"
-q "people analytics analyst"
-q "HR insights"
-q "talent analytics"
```

### Track 2 — HR-Tech / Product  *(differentiated niche — rank high)*
Recruiting-tech / HR-SaaS companies; analyst or associate-PM roles. TalentVector + LEARN-UP patent + PRD skills.

```
-q "product analyst"             # filter results to HR/recruiting/SaaS firms
-q "associate product manager"
-q "HR tech analyst"
-q "recruiting analyst"
-q "talent acquisition analyst"
-q "product operations analyst"
```

### Track 3 — Data Analyst / BI  *(solid, high volume — the backup net)*
Advanced Power BI/DAX, SQL, Python, real dashboards. Crowded field — domain projects (finance, SaaS) differentiate.

```
-q "data analyst"
-q "business analyst"
-q "business intelligence analyst"
-q "power bi analyst"
-q "analytics engineer"
-q "product analyst"
-q "reporting analyst"
```

### Track 4 — Founder's Office / BizOps / Strategy  *(high-value stretch)*
Realistic fresher version of the "Chief of Staff" ask. Target STARTUPS. Zero-to-one systems + founder-facing rep.

```
-q "founder's office"
-q "business operations"
-q "strategy associate"
-q "strategy and operations"
-q "chief of staff"              # rare at fresher level; surface + filter for "associate/analyst"
-q "business operations analyst"
```

## Company career pages (highest-signal source — monitor directly)

LinkedIn misses roles that only post to company career sites. Maintain a watch-list in
`target-companies.md`. For each company, run a targeted `WebSearch`/`WebFetch` against its careers page:

```
site:<company-careers-domain> ("people analytics" OR "data analyst" OR "founder's office" OR "product analyst")
"<Company>" careers ("HR analytics" OR "business operations") Bengaluru OR Chennai OR Remote
```

See `target-companies.md` for the seeded list and how to grow it.

## Seniority band (applies to every track)

Target **entry-level / junior / associate / analyst-level** roles — not senior. Two ways to bias searches:
- Append seniority terms to queries where it helps: `-q "junior data analyst"`, `-q "associate product manager"`, `-q "people analytics associate"`, `-q "graduate analyst"`, `-q "analyst - HR"`.
- When ranking results, **down-rank or flag** titles containing: senior, sr., lead, principal, staff, head, director, VP, "manager" (unless the posting body welcomes 0–2 yrs). Keep them visible but marked as a stretch, don't silently drop them.
LinkedIn's `detail` output includes a "seniority" field — use it to confirm band before recommending `/apply`.

## Date filter

Default `--jobage 14`. Only surface open postings; drop anything with a passed deadline.
If a posting's date is unknown, include it but flag "date unknown".

## Focus runs

`/scrape <focus>` narrows to one track or theme, e.g.:
- `/scrape people analytics` → Track 1 queries only, all locations
- `/scrape bengaluru` → all tracks, Bengaluru + Remote only
- `/scrape startup` → Tracks 2 + 4, plus the `target-companies.md` startup watch-list
- `/scrape broad` → every track × every location (highest volume, run sparingly)
