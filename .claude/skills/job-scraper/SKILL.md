---
name: job-scraper
description: >
  Autonomous Job Intelligence engine for Prathikkshaa. Discovers roles broadly (LinkedIn +
  official career pages) across five AI-first tracks, understands each JD, screens eligibility,
  scores fit, maps evidence, and returns an action-ready application table. Dedupes across runs.
  Triggers on: job scrape, find jobs, search jobs, new jobs, job search, scrape jobs, /scrape
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(cd .agents *), Bash(bun run *), WebFetch, WebSearch, Agent, AskUserQuestion
---

# Autonomous Job Intelligence Engine (India)

Discovers and evaluates roles for **Prathikkshaa R**, then prepares truthful, ready-to-submit
packages. **The candidate always submits; this engine never auto-submits.** Truth is absolute: never
invent experience, skills, titles, employers, certifications, metrics, tools, or responsibilities.
Make real experience look relevant; never manufacture relevance.

Config: [search-queries.md](search-queries.md) (5-track universe, locations, dedupe/freshness) ·
[fit-scoring.md](fit-scoring.md) (eligibility, evidence map, 8-dim score, labels) ·
[ai-evidence.md](ai-evidence.md) (real AI evidence vs gaps) · resume variants in `cv/`.

## Pipeline
`Discover → Understand JD → Classify → Eligibility → Fit → Evidence Map → Variant Select → (/apply: Tailor → Cover Letter → QA) → Table → Track`

### Stage 0 — Load state
Read `job_scraper/seen_jobs.json` (create `{"seen":{}}` if missing) and `job_search_tracker.csv`.

### Stage 1 — Discover (broad before selective)
- Run the LinkedIn CLI (search-queries.md) across the selected tracks × locations, incl. remote &
  hybrid passes. Default focus: Tracks **A + E** (AI, AI-Consulting) + **B** (Data), plus **C/D**
  when the run allows; `broad` = all five. Expand adjacent/emerging titles, don't just search the
  literal reference titles.
- **Beyond LinkedIn:** for promising companies, WebSearch/WebFetch the **official careers/ATS page**
  and capture the official application URL. For any aggregator hit, try to find the official posting.
- Build a broad pool first; don't stop at 10–20. Keep LinkedIn volume reasonable; back off on errors.

### Stage 2 — Understand each JD
Fetch detail (`... detail <id> --format plain` or WebFetch the official page). Extract: exact title,
company, location, remote/hybrid/onsite, employment type, required & preferred experience, education,
required & preferred skills, responsibilities, tools, certs, eligibility restrictions, deadline,
salary, official URL. Read what the employer wants the person to *do* — not just keywords.

### Stage 3 — Classify
Tag one or more tracks (AI/Applied AI · AI Consulting · Data/Analytics · HR/People Analytics ·
Strategy/Founder's Office · Technology/Business Consulting · Product/Growth · Other) by
responsibilities, not title.

### Stage 4 — Eligibility (fit-scoring.md §1)
Apply hard-blocker vs soft-preference and the YOE 3-signal rule. Mark clear hard blockers
`INELIGIBLE` with a reason and do **not** prepare an application (e.g. PwD-only programs, mandatory
5+ yrs, foreign-residence remote).

### Stage 5 — Fit score + label (fit-scoring.md §3–4)
8-dimension weighted score (rank, not fake precision) + REALISTIC / STRONG / STRETCH. AI (A/E) roles
get priority within ties, only when evidence supports it.

### Stage 6 — Evidence map (fit-scoring.md §2)
Per shortlisted role, map key JD requirements to real evidence (Strong / Partial / Learnable / Material
gap), grounded in ai-evidence.md and the master resume. Never convert a missing skill into a claim.

### Stage 7 — Variant select
Pick the resume variant matching the dominant hiring objective:
`variant_ai_consulting` · `variant_data_ai` · `variant_hr_people` · `variant_strategy_founders`
(all in `cv/`, built from `master_prathikkshaa.tex`). Don't create a 5th unless truly needed.

### Stage 8 — Store & dedupe
Add every fetched role to `seen_jobs.json` with track, city/mode, seniority, fit, official URL,
status. Dedupe by company+title+id+location+URL; the official posting wins. Present only roles not
already seen/applied.

## Output — search summary + table (real numbers only)
First a short **search summary with REAL counts** (career sites/portals actually visited, postings
found, after dedupe, after eligibility, shortlisted, and per-track counts). Never fabricate counts;
if only N sites were reachable, say N.

Then the **application table**, one row per recommended role, ranked by fit then AI-priority then
convenience:

| Priority | Company | Role | Track | Location/Mode | Fit (score+label) | Why It Fits | Key Gap | Official URL | Resume | Cover Letter | Status |

- `Resume` = the chosen variant PDF; `Cover Letter` = the generated letter (after /apply); make
  Job → Apply URL → Resume → Cover Letter obvious in one glance.
- If no official URL was found, show the source and mark `Official URL unavailable` (never invent one).

## Then
Per the saved workflow preference ([[scrape-apply-autonomous]]): after showing the table, prepare
tailored packages **autonomously** for the fit roles via `/apply` (truth-only, resume preserved,
correct variant), stopping only for eligibility blockers. Never auto-submit to an employer.

## Rules
Never fabricate postings or counts · respect dedupe · show everything but label it · only open roles ·
keep LinkedIn volume low (personal use, ToS) · official employer URL preferred.
