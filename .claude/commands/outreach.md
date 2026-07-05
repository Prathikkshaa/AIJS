# /outreach - Warm outreach for a role (safe, personalized, low-volume)

Given a role (a LinkedIn/careers URL or pasted posting) as `$ARGUMENTS`, help Prathikkshaa reach a real human about it — the right way. **This never scrapes or blasts HR emails.** It produces personalized, low-volume outreach through channels that actually work and stay within ToS and India's DPDP Act.

Follow these steps in order.

## Step 0: Parse
- Fetch the posting (WebFetch if URL, else use pasted text). Extract company, role, location, and — importantly — **any contact the posting itself offers** (a named recruiter, an application email, a "reach out to X" line).

## Step 1: Fit sanity-check
- Do a quick fit read against `01-candidate-profile.md` / `04-job-evaluation.md`. If it's a weak fit, say so — outreach on a bad-fit role wastes a warm channel.

## Step 2: Pick the best channel (in this priority order)
1. **Contact the posting already provides.** If the JD names a recruiter or gives an application email, that contact is offered to applicants — use it. Draft a short, specific email/message to that person.
2. **LinkedIn outreach (default, highest ROI).** Identify the likely recruiter or hiring manager for this role/team (WebSearch the company + role + "recruiter"/"talent"). Draft:
   - a **connection request note** (<300 chars, specific to the role, not generic), and
   - a **follow-up message** to send once connected.
   The user sends these manually — never automate LinkedIn actions.
3. **Referral path.** Suggest checking for 2nd-degree LinkedIn connections at the company and draft a short intro-request the user can send to a mutual connection.
4. **Verified single email (top targets only, optional).** ONLY if the user explicitly asks and this is a high-priority company: infer the likely pattern (e.g. `firstname.l@company.com`) from public info, tell the user to **verify it** (Hunter.io free tier / an MX+SMTP check) before sending, and draft ONE personalized email. Surface the caveats every time: deliverability risk, DPDP/consent considerations, keep it to one message, respect any opt-out. **Do not generate lists of guessed HR emails. Do not send bulk email.**

## Step 3: Draft, following the writing rules
- All drafts obey `03-writing-style.md` — **human, not AI-generated** (no banned words, no hollow openers like "I am writing to express my interest", varied sentence length, specific and concrete).
- Ground every claim in her real profile. Never fabricate. Substitute real contact details from `profile.secret.json` only into messages the user will actually send — never into tracked files.
- Keep messages short. Lead with one specific, true hook (a real result or a genuine reason this company/role fits her), one line on fit, one clear ask.

## Step 4: Present
- Show the recommended channel, the draft(s), and a one-line "why this channel" note.
- Remind the user: send it yourself, keep volume low and personalized, and prefer the official application in parallel — outreach complements the application, it doesn't replace it.

## Hard rules
- No scraping of contact info from LinkedIn or elsewhere; no bulk/automated email; no guessed-email lists.
- Personalized, human-sent, low-volume only. Quality over quantity — a recruiter remembers one sharp message and blocks a hundred cold blasts.
