"use client";

import { useMemo, useState } from "react";
import { useJobs, useTracker } from "@/lib/storage";
import { Fit, Job, Mode, Seniority, Track } from "@/lib/types";

const TRACKS: Track[] = [
  "People / HR Analytics",
  "HR-Tech / Product",
  "Founder's Office / BizOps",
  "Data Analyst / BI",
  "Other",
];
const FITS: Fit[] = ["High", "Medium", "Low", "Unrated"];
const MODES: Mode[] = ["Remote", "Hybrid", "Onsite", "Unknown"];

function fitColor(fit: Fit) {
  if (fit === "High") return { color: "var(--accent)", background: "var(--accent-soft)" };
  if (fit === "Medium") return { color: "var(--warn)", background: "transparent" };
  if (fit === "Low") return { color: "var(--danger)", background: "transparent" };
  return {};
}

export default function JobsPage() {
  const [jobs, setJobs] = useJobs();
  const [, setTracker] = useTracker();
  const [showImport, setShowImport] = useState(jobs.length === 0);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState("");
  const [trackFilter, setTrackFilter] = useState<string>("All");
  const [fitFilter, setFitFilter] = useState<string>("All");
  const [modeFilter, setModeFilter] = useState<string>("All");

  const filtered = useMemo(() => {
    return jobs
      .filter((j) => trackFilter === "All" || j.track === trackFilter)
      .filter((j) => fitFilter === "All" || j.fit === fitFilter)
      .filter((j) => modeFilter === "All" || j.mode === modeFilter)
      .sort((a, b) => {
        const order = { High: 0, Medium: 1, Low: 2, Unrated: 3 };
        return order[a.fit] - order[b.fit];
      });
  }, [jobs, trackFilter, fitFilter, modeFilter]);

  function handleImport() {
    setImportError("");
    try {
      const parsed = JSON.parse(importText);
      const rows: Record<string, unknown>[] = Array.isArray(parsed) ? parsed : parsed.jobs || [];
      if (!rows.length) throw new Error("No jobs found in this JSON.");
      const imported: Job[] = rows.map((r, i) => ({
        id:
          (r.id as string) ||
          `${(r.company as string) || "unknown"}-${(r.title as string) || "role"}-${i}`,
        title: (r.title as string) || "Untitled role",
        company: (r.company as string) || "Unknown company",
        location: (r.location as string) || "",
        mode: (r.mode as Mode) || "Unknown",
        track: (r.track as Track) || "Other",
        fit: (r.fit as Fit) || "Unrated",
        seniority: (r.seniority as Seniority) || "Unknown",
        url: (r.url as string) || undefined,
        postedDate: (r.date as string) || (r.postedDate as string) || undefined,
        notes: (r.notes as string) || undefined,
        addedAt: new Date().toISOString().slice(0, 10),
      }));
      // Merge, de-duplicating by id
      const byId = new Map(jobs.map((j) => [j.id, j]));
      imported.forEach((j) => byId.set(j.id, { ...byId.get(j.id), ...j }));
      setJobs(Array.from(byId.values()));
      setImportText("");
      setShowImport(false);
    } catch (e) {
      setImportError(
        e instanceof Error
          ? `Couldn't parse that: ${e.message}`
          : "Couldn't parse that JSON."
      );
    }
  }

  function addToTracker(job: Job) {
    setTracker((prev) => [
      {
        id: `${job.id}-tracker`,
        jobId: job.id,
        company: job.company,
        role: job.title,
        status: "wishlist",
        source: "scrape",
        updatedAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  }

  function removeJob(id: string) {
    setJobs(jobs.filter((j) => j.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Jobs</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            Paste the JSON output from <code>/scrape</code> to browse it here.
          </p>
        </div>
        <button className="btn" onClick={() => setShowImport((v) => !v)}>
          {showImport ? "Close import" : "Import from /scrape"}
        </button>
      </div>

      {showImport && (
        <div className="card p-4 space-y-3">
          <textarea
            rows={8}
            placeholder='Paste JSON here, e.g. [{"title":"People Analytics Analyst","company":"Acme","location":"Bengaluru","mode":"Hybrid","track":"People / HR Analytics","fit":"High","seniority":"Junior","url":"https://..."}]'
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            className="font-mono text-xs"
          />
          {importError && <p style={{ color: "var(--danger)" }} className="text-sm">{importError}</p>}
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={handleImport}>
              Import
            </button>
            <button
              className="btn"
              onClick={() => {
                setImportText("");
                setImportError("");
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Filter label="Track" value={trackFilter} onChange={setTrackFilter} options={["All", ...TRACKS]} />
        <Filter label="Fit" value={fitFilter} onChange={setFitFilter} options={["All", ...FITS]} />
        <Filter label="Mode" value={modeFilter} onChange={setModeFilter} options={["All", ...MODES]} />
        <span className="ml-auto text-sm self-center" style={{ color: "var(--muted)" }}>
          {filtered.length} of {jobs.length} roles
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-8 text-center text-sm" style={{ color: "var(--muted)" }}>
          No jobs yet. Run <code>/scrape</code> in Claude Code, copy the JSON output, and import it above.
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((job) => (
            <div key={job.id} className="card p-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-medium">{job.title}</h3>
                  <span className="chip" style={fitColor(job.fit)}>
                    {job.fit} fit
                  </span>
                  {job.seniority === "Stretch (Senior)" && (
                    <span className="chip" style={{ color: "var(--warn)" }}>
                      Stretch
                    </span>
                  )}
                </div>
                <p className="text-sm mt-0.5" style={{ color: "var(--muted)" }}>
                  {job.company} · {job.location || "Location n/a"} · {job.mode}
                </p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  <span className="chip chip-accent">{job.track}</span>
                  {job.postedDate && <span className="chip">{job.postedDate}</span>}
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                {job.url && (
                  <a href={job.url} target="_blank" rel="noreferrer" className="btn text-center">
                    Open ↗
                  </a>
                )}
                <button className="btn" onClick={() => addToTracker(job)}>
                  + Tracker
                </button>
                <button className="btn" onClick={() => removeJob(job.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Filter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="text-sm flex items-center gap-2">
      <span style={{ color: "var(--muted)" }}>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="!w-auto">
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
