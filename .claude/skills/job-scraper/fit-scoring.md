# Fit Scoring, Eligibility & Evidence Mapping

The judgment layer of the engine. Applied per role after the JD is understood (SKILL.md Stage 2).
Order: **Eligibility gate → Evidence map → Fit score → Label**. A role must pass eligibility before
it is worth scoring or preparing.

---

## 1. Eligibility gate (hard blockers vs soft preferences)

Separate **hard blockers** (disqualify) from **soft preferences** (do not disqualify).

**Hard blockers → mark `INELIGIBLE`, give reason, do not prepare an application:**
- Mandatory experience clearly above band (e.g. "3+ years required", "minimum 5 years"), when
  the requirement reads as mandatory not preferred.
- Restricted demographic/eligibility programs she does not qualify for (e.g. Myntra Udaan = People
  With Disabilities only).
- Foreign-remote roles that legally/operationally require residence outside India.
- Mandatory certification/clearance/licence she does not hold and cannot obtain in time.
- Mandatory degree/graduation-year she does not meet.
- Mandatory technology that is a genuine hard requirement and a true gap.

**Soft preferences → keep, note as gap, may still be STRONG/STRETCH:**
- "Preferred", "nice to have", "a plus", "bonus", "ideally".
- Pedigree preferences ("IIT/BITS/NIT preferred") — a preference, not a blocker → STRETCH label.
- A single preferred tool among many.

**YOE signal rules (three distinct signals — do not collapse them):**
- **YOE not mentioned** → treat as *unknown*, NOT as a hidden requirement. If the rest fits, keep.
- **YOE not required** ("freshers welcome", "0 years", "entry level", "graduates welcome", "no prior
  experience") → strong positive; prioritize.
- **YOE required** ("3+ years required", clearly mandatory) → meaningful gap or hard blocker by degree.
- "1–2 years preferred" ≠ blocker. "2–4 years" → include only if the rest is highly aligned.

Never decide seniority from the **title** alone — read the JD body. A "Consultant" or "Manager"
title can be an early-career role in Indian usage; a junior-sounding title can hide a 5-year ask.

---

## 2. Evidence map (per shortlisted role)

For each important JD requirement, classify the candidate's real evidence. The key question is
**"Do I lack the skill, or lack evidence of the skill?"** — never convert missing evidence into a
claim. Pull evidence from [ai-evidence.md](ai-evidence.md), the master resume, and projects.

| Match level | Meaning | Action in application |
|---|---|---|
| **Strong** | Direct, demonstrable evidence | Lead with it |
| **Partial / transferable** | Adjacent evidence that reasonably transfers | Frame the transfer honestly |
| **Learnable gap** | No evidence, but foundation makes it fast to learn | Acknowledge; note ramp |
| **Material gap** | No evidence, matters to the role | State honestly; do not hide |
| **Hard blocker** | Missing mandatory requirement | Role is INELIGIBLE (see gate) |

Distinguish requirement tiers so you don't overfit to keywords: **Core / Important / Preferred /
Nice-to-have / Buzzword.** A JD with 25 technologies does not require 25 matches. Keyword matching
alone must never produce a high score if the actual **responsibilities** are unsuitable.

---

## 3. Fit score (structured, for ranking — not fake precision)

Weighted 0–100. Use it to rank, not to imply false accuracy.

| Dimension | Weight | What it measures |
|---|---|---|
| Core skill match | 25% | Overlap with the role's core, must-have skills |
| Experience / seniority match | 20% | Is the band right (entry/junior/associate/analyst/consultant)? |
| Education match | 10% | Degree/field fit (B.Tech AIML + MBA is broad) |
| Responsibility match | 15% | Does she genuinely do this kind of work? |
| Technical match | 10% | Specific tools/stack overlap |
| Business / domain match | 10% | Domain + business-understanding fit |
| Location / eligibility match | 5% | Remote-India > Coimbatore > Chennai/Bengaluru > other |
| Career relevance | 5% | Advances the AI-first direction / ownership path |

**AI-relevance adjustment:** Track A / Track E roles (genuine AI or AI-consulting) get priority
within ties and a modest career-relevance boost, because AI is the stated direction — but only when
real evidence supports the fit. Never let direction inflate a score the evidence doesn't earn.

**Bands:**
- 90–100 Exceptional · 80–89 Strong · 70–79 Good/realistic · 60–69 Stretch (worth it if valuable &
  gaps learnable) · <60 usually skip (override only for unusually valuable, learnable-gap roles).

---

## 4. Realism label (always shown, never disguised)

Independent of the numeric score, tag each recommended role:
- **REALISTIC** — band and core requirements clearly met; credible interview probability.
- **STRONG** — strong alignment on the things that matter; minor gaps only.
- **STRETCH** — responsibilities align but there's a real gap (pedigree pref, 1–3 yrs, a material
  skill). Include if valuable, but label it honestly. Never dress a stretch up as a strong fit.

---

## 5. Location ranking (preference, not a filter)
Rank, don't exclude, by convenience: **India-Remote (accepts India) > Coimbatore (home) >
Chennai / Bengaluru > other Indian cities (note relocation).** A strong India-remote AI role
outranks an equivalent onsite role. Drop only foreign-remote roles that require residing abroad.
If a remote policy is unclear, check the official JD before assuming eligibility.
