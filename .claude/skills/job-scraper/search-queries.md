# Search Universe — Prathikkshaa R (Autonomous Job Intelligence Engine)

Role names here are the **starting signal, not the boundary**. Use them to understand the work she
is drawn to, then discover adjacent/emerging titles and judge each by the **JD + her profile**, not
the title. Priority is AI-first (Tracks A & E), but every role is judged honestly via
[fit-scoring.md](fit-scoring.md) against [ai-evidence.md](ai-evidence.md).

## Engines
1. **LinkedIn CLI** (from `.agents`) — primary breadth engine:
   ```bash
   cd .agents
   bun run skills/linkedin-search/cli/src/cli.ts search -q "<query>" -l "<location>" --jobage 14 --limit 15 --format json
   ```
   Flags: `--remote remote|hybrid|onsite`, `--jobage`, `--limit`. Detail: `... detail <id> --format plain`.
2. **Official career pages / ATS** via WebSearch + WebFetch — discover the employer's own posting and
   prefer the **official application URL**. Search broadly (not only LinkedIn). For any aggregator
   hit, try to locate the official Company→Careers→Job page; if none is accessible, keep the source
   and mark `Official URL unavailable` (never invent one).

Keep LinkedIn volume reasonable (personal use, ToS): sequential runs, `--limit`, back off on errors.
Report **real** coverage counts only (see SKILL.md search summary) — never claim numbers not visited.

## Locations (priority order — ranked, not filtered)
India-Remote (accepts India) · Coimbatore (home) · Chennai · Bengaluru · other Indian cities (note
relocation). Add `--remote remote` and `--remote hybrid` passes. Drop only foreign-remote roles that
require residing abroad.

## Track A — AI / Applied AI  *(top priority)*
Reference titles (expand adjacently): AI Analyst · AI Associate · Applied AI Associate · AI Consultant ·
Junior/Associate AI Consultant · AI Strategy Analyst/Associate · Generative AI Analyst/Associate ·
GenAI Consultant · AI Solutions Associate/Consultant · AI Implementation Associate · AI Transformation
Analyst/Associate · AI Business Analyst · AI Product Analyst · AI Operations / AI Automation Analyst ·
LLM / RAG application roles accepting juniors · Prompt / AI-workflow roles.
```
-q "AI analyst"  -q "AI associate"  -q "generative AI analyst"  -q "AI product analyst"
-q "AI automation"  -q "applied AI"  -q "AI business analyst"  -q "GenAI"
```
Exclude by JD (not title): Senior/Staff/Lead/Principal ML or AI Engineer, specialized research roles
requiring substantial pro experience — unless the JD explicitly welcomes early-career.

## Track E — AI Consulting / Technology Consulting  *(top priority, own family)*
AI Consultant · Junior/Associate AI Consultant · AI Consulting Analyst · AI Advisory Analyst · AI
Strategy/Transformation Consultant · GenAI Consultant/Advisory Analyst · AI Solutions Consultant/Analyst ·
Technology Consultant / Consulting Analyst · Digital Transformation Consultant/Analyst · Data & AI
Consultant / Consulting Analyst · Emerging Technology Consultant · Automation Consultant · AI
Implementation Consultant · Associate Consultant (AI/data/automation/analytics/digital).
```
-q "AI consultant"  -q "technology consulting analyst"  -q "digital transformation analyst"
-q "data and AI consultant"  -q "associate consultant"  -q "AI strategy consultant"
```
Do not reject a role for saying "consultant" — check the YOE. 0–2 yrs / fresh grad / MBA / analyst /
associate = actively consider.

## Track B — Data / Analytics / BI
Data Analyst · Junior/Associate Data Analyst · Business Analyst · Analytics Analyst/Associate · BI
Analyst · Product Analyst · Product Analytics Associate · Data & AI Analyst · Data Science Associate ·
Junior Data Scientist (where realistic) · Decision Science Analyst · Strategy & Analytics Analyst ·
Operations Analyst · Reporting & Analytics.
```
-q "data analyst"  -q "business analyst"  -q "product analyst"  -q "business intelligence analyst"
-q "analytics associate"  -q "decision science analyst"
```

## Track D — Strategy / Founder's Office / Business
Founder's Office Associate/Analyst · Strategy Analyst/Associate · Business Strategy Analyst/Associate ·
Business Operations Analyst/Associate · Chief of Staff Associate (genuinely junior) · Growth Analyst ·
Growth Strategy Associate · Strategic/Special Projects Analyst · Corporate Strategy Analyst ·
Management Consulting Analyst · Business Consulting Associate.
```
-q "founder's office"  -q "strategy associate"  -q "business operations"  -q "growth analyst"
-q "chief of staff"  -q "strategy and operations"
```

## Track C — HR / People Analytics
People Analytics · HR Analytics · People/HR Data Analyst · Workforce Analytics · HR Reporting &
Analytics · People Insights · Talent Analytics · HRIS / HR Technology Analyst · People Operations
Analytics · Organizational Analytics.
```
-q "people analytics"  -q "HR analyst"  -q "HR data analyst"  -q "workforce analytics"
-q "talent analytics"  -q "HR reporting analytics"
```

## Classification (a role may hold multiple tracks)
Tag each by responsibilities, not title: AI/Applied AI · AI Consulting · Data/Analytics · HR/People
Analytics · Strategy/Founder's Office · Technology Consulting · Business Consulting · Product/Growth ·
Other. Example: "AI Strategy Analyst" = AI/Applied AI + AI Consulting + Strategy.

## Prioritize employers with
Active junior AI / AI-consulting hiring · analyst/associate/graduate/early-career programs · strong
AI/data/consulting practices · India or remote-India roles · realistic interview probability. Do not
burn the run on roles that obviously need 5+ years.

## Dedupe & freshness
Dedupe by company + title + job-id + location + URL across LinkedIn/aggregators/official page → the
**official employer posting wins**. Store all fetched in `seen_jobs.json`. Prefer recent postings;
drop expired ones; if a date is missing, confirm the page is still active before including.

## Seniority band (all tracks)
Target: internship-to-FT conversion · graduate/trainee · entry · junior · associate · analyst ·
consultant/associate-consultant · 0–2 / 0–3 yrs · 1–2 yrs if fit is strong. Include 2–4 yrs only when
the rest aligns strongly and the ask looks flexible. Avoid Senior/Lead/Principal/Staff/Manager/Head/
Director and mandatory 5+ yrs — judged from the JD body, never the title.
