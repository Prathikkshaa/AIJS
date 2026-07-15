<p align="center">
  <img src="claude_animation.gif" alt="AI Job Search Assistant" width="180">
</p>

<h1 align="center">AIJS — AI Job Search Assistant</h1>

<p align="center">
  A <a href="https://claude.com/claude-code">Claude Code</a>–driven job-search assistant that finds real roles, scores them against a real profile, and drafts tailored, human-sounding applications — customized for the Indian market.
</p>

---

## What this is

AIJS turns Claude Code into an end-to-end job-search workflow: **discover → score → tailor → apply**. You run a command in your terminal; Claude searches live job listings, ranks them by genuine fit, and — when you pick one — writes a CV and cover letter tailored to that posting, grounded only in your real experience.

This is a personal fork, customized for **Prathikkshaa R** ([LinkedIn](https://www.linkedin.com/in/prathikkshaapr/) · [GitHub](https://github.com/Prathikkshaa) · [Portfolio](https://portfolio-ten-sable-16.vercel.app/) · [Medium](https://medium.com/@Prathikkshaa)) and the Indian market. It's built on [MadsLorentzen/ai-job-search](https://github.com/MadsLorentzen/ai-job-search) (MIT) — the original ships Danish job-board scrapers; this fork replaces them with an India-wide LinkedIn engine and company-career-page monitoring.

## Who it's tuned for

Four target tracks, searched together and ranked by where the candidate is most competitive, across **Coimbatore / Chennai / Bengaluru / Remote** (remote *and* hybrid), at **entry / junior / associate / analyst** level:

1. **People / HR Analytics** — the strongest, most differentiated track.
2. **HR-Tech / Product** — analyst or associate-PM roles at recruiting-tech / HR-SaaS companies.
3. **Founder's Office / BizOps / Strategy** — startup roles for a generalist who wants scope to think.
4. **Data Analyst / BI** — the high-volume backup net.

Senior/lead/manager+ roles aren't hidden — they're surfaced but tagged `[STRETCH]` and ranked below in-band roles.

## How it works

```
/scrape                     /apply <url>                      /outreach <url>
   |                            |                                  |
   v                            v                                  v
LinkedIn (all tracks ×      Score fit (5 dimensions),         Personalized, low-volume
cities + remote/hybrid) +   then draft a tailored CV +        outreach: posting contact,
company career pages         cover letter, review, compile     LinkedIn DM, referral path
   |                         & verify the PDF                      |
   v                            |                                  v
Ranked, deduped,               v                              You send it — never a
tagged matches             Human-sounding, truthful,          scraped-email blast
                           ATS-friendly application
```

### Commands
| Command | What it does |
|---|---|
| `/scrape [focus]` | Search + rank new roles. Focus by track (`people analytics`), city (`bengaluru`), or `startup` / `broad`. |
| `/apply <url or text>` | Evaluate fit, then draft + review + compile a tailored CV and cover letter. |
| `/outreach <url or text>` | Draft safe, personalized outreach (LinkedIn message, posting contact, referral). |
| `/setup [--section x]` | Build or refine the candidate profile. |
| `/expand` | Enrich the profile from linked GitHub / portfolio / Medium. |
| `/upskill [url]` | Skill-gap analysis and a learning plan. |

### Dashboard (optional visual companion)

A local web UI in [`dashboard/`](dashboard) — a browser view over the same workflow: a job browser (import the JSON from `/scrape`), a kanban application tracker, a profile editor, and a side-by-side CV/cover-letter PDF preview.

**Nothing you enter in it ever leaves your browser.** It's a static Next.js app with no backend — all data (jobs, tracker, profile) lives in `localStorage`, and PDFs are loaded from local files via the browser's file picker, never uploaded. That's what makes it safe to deploy publicly like a portfolio site: the *code* is public, your *data* isn't.

```bash
cd dashboard
npm install
npm run dev      # http://localhost:3000
```

## The rules it follows

- **Never fabricate.** It reframes and re-emphasizes real experience to match a posting, but never invents skills, metrics, titles, or domains. Every claim must survive the "could you explain this in an interview without backtracking?" test.
- **Reads human, not AI-generated.** A banned-words list (delve, leverage, spearhead, passionate…), anti-tell structural rules, and a read-aloud gate every document must pass. This is the #1 quality check.
- **India / early-career norms.** ATS-friendly, no photo, 1–2 pages, English.
- **Honest fit scoring.** Five weighted dimensions (skills, experience, behavioral, career alignment, location) with gaps flagged, not hidden.

## Privacy

Personal contact details are **never committed**. Tracked files use `[[PHONE]]` / `[[EMAIL]]` tokens; the real values live only in a local, gitignored `profile.secret.json`. The workflow substitutes them into generated CVs/cover letters (also gitignored) at draft time. To run this yourself, copy `profile.secret.example.json` → `profile.secret.json` and fill it in.

## Quick start

```bash
# 1. Prerequisites
npm install -g bun          # runs the LinkedIn search CLI (zero deps)
#   + Claude Code, and a LaTeX distribution (MiKTeX) for the PDF step of /apply

# 2. Clone
git clone https://github.com/Prathikkshaa/AIJS.git
cd AIJS

# 3. Add your local secret (never committed)
cp profile.secret.example.json profile.secret.json   # then edit it

# 4. Smoke-test the search engine (no Claude Code needed)
cd .agents
bun run skills/linkedin-search/cli/src/cli.ts search -q "people analytics" -l "Bengaluru, Karnataka, India" --format table
cd ..

# 5. Run the real thing
claude          # then, inside Claude Code:
#   /scrape people analytics
#   /apply <a job URL or pasted posting>
```

See [SETUP.md](SETUP.md) for the full guide.

## Notes & limits

- The LinkedIn search uses public `jobs-guest` endpoints — **personal use only**, keep volume low (LinkedIn ToS).
- Applications are never auto-submitted; you review and send everything yourself.
- `/outreach` does **not** scrape or bulk-email HR contacts — it drafts personalized, human-sent messages through legitimate channels.

## Credits & license

Built on [MadsLorentzen/ai-job-search](https://github.com/MadsLorentzen/ai-job-search). Customized with [Claude Code](https://claude.com/claude-code). MIT — see [LICENSE](LICENSE).
