"use client";

import Link from "next/link";
import { useJobs, useTracker, useProfile } from "@/lib/storage";

export default function Home() {
  const [jobs, , jobsHydrated] = useJobs();
  const [tracker, , trackerHydrated] = useTracker();
  const [profile, , profileHydrated] = useProfile();

  const hydrated = jobsHydrated && trackerHydrated && profileHydrated;
  const highFit = jobs.filter((j) => j.fit === "High").length;
  const active = tracker.filter((t) => t.status === "applied" || t.status === "interviewing").length;
  const offers = tracker.filter((t) => t.status === "offer").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{hydrated ? profile.name : "…"}</h1>
        <p className="mt-1" style={{ color: "var(--muted)" }}>
          {hydrated ? profile.headline : ""}
        </p>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
          {hydrated ? profile.status : ""}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Stat label="Jobs tracked" value={jobs.length} />
        <Stat label="High fit" value={highFit} accent />
        <Stat label="Active applications" value={active} />
        <Stat label="Offers" value={offers} accent />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Panel
          title="Import your latest scrape"
          body="Run /scrape in Claude Code, copy the JSON output, and paste it into the Jobs tab to browse and filter it visually."
          href="/jobs"
          cta="Go to Jobs"
        />
        <Panel
          title="Track your applications"
          body="Move roles across Wishlist -> Applied -> Interviewing -> Offer / Rejected. Replaces job_search_tracker.csv with a visual board."
          href="/tracker"
          cta="Go to Tracker"
        />
        <Panel
          title="Edit your profile"
          body="Update your tracks, target locations, and skills without hand-editing markdown files."
          href="/profile"
          cta="Go to Profile"
        />
        <Panel
          title="Preview CV & cover letter"
          body="Open a generated PDF locally to review it side by side before you send it. Files never leave your browser."
          href="/preview"
          cta="Go to Preview"
        />
      </div>

      <div className="card p-4 text-sm" style={{ color: "var(--muted)" }}>
        This dashboard is a companion to the CLI-driven workflow in this repo (<code>/scrape</code>, <code>/apply</code>,{" "}
        <code>/outreach</code>). All data you enter here is stored only in this browser&apos;s local storage; it is
        never uploaded, and it disappears if you clear your browser data. Use Export data on the Profile page to
        back it up as a file.
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="card p-4">
      <div
        className="text-2xl font-semibold tabular-nums"
        style={{ color: accent ? "var(--accent)" : "var(--foreground)" }}
      >
        {value}
      </div>
      <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
        {label}
      </div>
    </div>
  );
}

function Panel({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <div className="card p-5 flex flex-col justify-between gap-4">
      <div>
        <h2 className="font-medium">{title}</h2>
        <p className="text-sm mt-1.5" style={{ color: "var(--muted)" }}>
          {body}
        </p>
      </div>
      <Link href={href} className="btn w-fit">
        {cta} &rarr;
      </Link>
    </div>
  );
}
