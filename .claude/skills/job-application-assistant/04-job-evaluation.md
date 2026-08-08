# Job Evaluation Framework

> **Engine v2:** the authoritative scoring model, eligibility gate (hard-blocker vs learnable-gap),
> YOE 3-signal rule, evidence map, and REALISTIC/STRONG/STRETCH labels now live in
> `.claude/skills/job-scraper/fit-scoring.md`, grounded in `ai-evidence.md`. Use those for the
> weighted 8-dimension score and variant selection. The dimensions below remain valid context.

<!-- SETUP: Skill match areas and career goals are personalized by running /setup -->

## Scoring Dimensions

Evaluate each job posting against these five dimensions:

### 1. Technical Skills Match (0-100)
How well do the required/preferred skills align with the candidate's capabilities?

| Score | Meaning |
|-------|---------|
| 80-100 | Core requirements are primary skills |
| 60-79 | Most requirements match, 1-2 gaps that are learnable |
| 40-59 | Partial match, significant upskilling needed |
| 0-39 | Fundamental mismatch |

**Strong match areas:** Python · SQL · Power BI (advanced DAX) · people/HR analytics · attrition & retention modeling · survival analysis · predictive analytics (scikit-learn, XGBoost) · dashboarding & data storytelling · finance analytics (statements, ratios, Monte Carlo) · AI-native/agentic tooling (Claude Code, N8N, Power Automate) · TA operations
**Moderate match areas:** Tableau · sentence-transformer/NLP embeddings · product/PRD & roadmapping · A/B experimentation · Streamlit apps · SaaS metrics (NRR/ARR, churn)
**Weak / gap areas (be honest, don't fabricate):** large-scale production data engineering (Spark, dbt, cloud warehouses) · years of full-time experience · deep single-vertical domain depth · research-level causal inference · people-management headcount

### 2. Experience Match (0-100)
Does work history align with what they're looking for?

| Score | Meaning |
|-------|---------|
| 80-100 | Direct experience in the same domain and role type |
| 60-79 | Related experience, transferable skills clear |
| 40-59 | Adjacent experience, would need to make the case |
| 0-39 | Unrelated experience |

**Strong:** people/HR analytics, talent-acquisition operations & analytics, workforce/attrition intelligence, BI dashboarding, applied ML for people & SaaS problems (internship + MBA + multiple shipped projects)
**Moderate:** general business/data analytics, finance analytics, product/HR-tech analyst work, founder's-office/BizOps-style cross-functional problem solving (founder-facing + zero-to-one systems, but not a titled BizOps role yet)
**Entry-level / stretch:** titled Product Manager, Chief of Staff, Data Engineer, Data Scientist at senior bar — frame adjacent evidence honestly and target associate/analyst-level entry points

### 3. Behavioral/Culture Fit (0-100)
Does the role and company culture match the behavioral profile?

| Score | Meaning |
|-------|---------|
| 80-100 | Culture strongly matches behavioral preferences |
| 60-79 | Mixed signals but mostly compatible |
| 40-59 | Some friction areas |
| 0-39 | Significant culture mismatch |

**Red flags to research:** Department disorganization, work dominated by maintenance over development, poor chemistry with leadership, culture mismatches. Check reviews, media coverage, LinkedIn connections, and network contacts for insider perspective.

### 4. Location & Logistics (Pass/Note — no hard filter)
No hard location constraint. Do not FAIL a role on location; instead tag and note convenience:
- Coimbatore (home) / Remote: PASS — most convenient
- Chennai / Bengaluru (onsite or hybrid): PASS — willing to relocate
- Other Indian cities: PASS — note relocation required
- Outside India / requires visa: FLAG (discuss with user)
- International travel: NOTE only

### 5. Career Alignment & Motivation (0-100)
Does this role advance career goals and contain tasks that energize?

| Score | Meaning |
|-------|---------|
| 80-100 | Strongly aligned with career direction, clear growth path |
| 60-79 | Good role but only partially aligned with long-term goals |
| 40-59 | Decent job but doesn't build toward career goals |
| 0-39 | Dead end or backwards step |

**Career goals:**
- Land a high-value first full-time role that plays to the AI/ML + business-analytics dual background — ideally in people/HR analytics or an analytics-heavy product/SaaS team.
- Grow toward roles with real ownership and cross-functional scope (Founder's Office / BizOps / analytics lead) where she can think and figure things out.
- Build in an AI-native environment; keep shipping real artifacts and driving decisions with data.

**Motivation filter:** Evaluate not just whether she *can* do the tasks, but whether they will *energize* her.
- Tasks that energize: owning an ambiguous problem end-to-end, turning messy/people data into decisions, building dashboards/models/automations that get used, cross-functional work, AI-native building, founder-facing/high-visibility work.
- Tasks that likely drain: narrow repetitive ticket-work with no ownership, pure maintenance with no build, rigid low-autonomy hierarchy.
- Non-task factors: autonomy, leadership quality, a team that ships, genuine learning curve.

**Life situation alignment:**
- **Security**: fresh graduate seeking her first full-time role, available immediately — a solid offer has real value; balance high-value stretch bets with actively applying to strong backups.
- **Flexibility**: fully flexible on location/mode (remote, hybrid, onsite across Coimbatore/Chennai/Bengaluru).
- **Professional development**: prioritize roles with mentorship, ownership, and a steep learning curve over pure brand/pay.

### 6. Salary Benchmark (Optional)

If the salary lookup tool is configured (`salary_data.json` exists), look up the company:
```
python salary_lookup.py "<Company Name>" --json
```

If a city is known from the posting, add `--city "<City>"` to narrow results.

Present findings as:
```
### Salary Benchmark
| Metric | Value |
|--------|-------|
| [Category] index | XX.X (+/-X.X% vs baseline) |
| Overall index | XX.X (+/-X.X% vs baseline) |
```

Interpret results relative to the baseline defined in the data file's metadata. For index-based data, higher typically means above-market compensation.

If the salary tool is not configured, skip this section.

## Output Format

Present the evaluation as:

```
## Job Fit Evaluation: [Role] at [Company]

| Dimension | Score | Notes |
|-----------|-------|-------|
| Technical Skills | XX/100 | [brief note] |
| Experience Match | XX/100 | [brief note] |
| Behavioral Fit | XX/100 | [brief note] |
| Location | PASS/FAIL | [brief note] |
| Career Alignment | XX/100 | [brief note] |

**Overall Score: XX/100** (weighted average of scored dimensions)

### Verdict: [Strong Fit / Good Fit / Moderate Fit / Weak Fit / Poor Fit]

### Key Strengths for This Role
- [bullet points]

### Gaps to Address
- [bullet points]

### Recommendation
[1-2 sentences: apply/skip/apply with caveats]

### Company Research Checklist
- [ ] Checked company website (mission, values, recent news)
- [ ] Checked review sites (Glassdoor, AmbitionBox — India-specific, etc.)
- [ ] Checked LinkedIn for team size, recent hires, connections
- [ ] Checked media for restructuring, growth, or workplace issues
- [ ] Identified network contacts who may know the team/manager
```

## Weighting
- Technical Skills: 30%
- Experience Match: 25%
- Behavioral Fit: 15%
- Career Alignment: 30%

(Location is pass/fail, not weighted)

## Thresholds
- **Strong Fit** (75+): Definitely apply, tailor everything
- **Good Fit** (60-74): Apply, address gaps in cover letter
- **Moderate Fit** (45-59): Consider carefully, discuss with user
- **Weak Fit** (30-44): Probably skip unless strategic reasons
- **Poor Fit** (<30): Skip

## Pre-Application: Call the Employer (Best Practice)

Before writing the application, consider whether the candidate should call the contact person listed in the posting. **Only call if there are substantive questions** - never call just to "be remembered."

### When to Suggest Calling
- The posting has unclear or ambiguous requirements
- It's unclear which competencies are essential vs. nice-to-have
- The role description is vague about day-to-day tasks
- There's a named contact person who invites questions

### Good Questions to Ask
- "What are the primary challenges in this role?"
- "How is time typically divided across the listed responsibilities?"
- "Which competencies are most critical for success in this position?"
- "What does success look like in the first 6-12 months?"

### Rules for the Call
- Prepare a 30-second "elevator pitch" about your background in case they ask
- The call's purpose is **gathering information**, not delivering a pitch
- Take notes - use what you learn to tailor the application
- Reference the conversation naturally in the cover letter ("After speaking with [name], I was especially drawn to...")
