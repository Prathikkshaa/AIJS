"use client";

import { useRef, useState } from "react";
import { useProfile } from "@/lib/storage";
import { exportAllData, importAllData } from "@/lib/storage";

export default function ProfilePage() {
  const [profile, setProfile] = useProfile();
  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState("");

  function update<K extends keyof typeof profile>(key: K, value: (typeof profile)[K]) {
    setProfile({ ...profile, [key]: value });
  }

  function updateLink(key: keyof typeof profile.links, value: string) {
    setProfile({ ...profile, links: { ...profile.links, [key]: value } });
  }

  function downloadExport() {
    const data = exportAllData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aijs-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importAllData(reader.result as string);
        setImportMsg("Imported. Reload the page to see the restored data.");
      } catch {
        setImportMsg("Couldn't read that file — make sure it's an AIJS export.");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold">Profile</h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Editable locally. Your phone and email are intentionally not stored here — keep those in your
          local <code>profile.secret.json</code> as the repo already does.
        </p>
      </div>

      <Section title="Identity">
        <Field label="Name" value={profile.name} onChange={(v) => update("name", v)} />
        <Field label="Headline" value={profile.headline} onChange={(v) => update("headline", v)} />
        <Field label="Location" value={profile.location} onChange={(v) => update("location", v)} />
        <Field label="Status" value={profile.status} onChange={(v) => update("status", v)} />
      </Section>

      <Section title="Links">
        <Field label="GitHub" value={profile.links.github} onChange={(v) => updateLink("github", v)} />
        <Field label="LinkedIn" value={profile.links.linkedin} onChange={(v) => updateLink("linkedin", v)} />
        <Field label="Portfolio" value={profile.links.portfolio} onChange={(v) => updateLink("portfolio", v)} />
        <Field label="Medium" value={profile.links.medium} onChange={(v) => updateLink("medium", v)} />
        <Field label="Notion" value={profile.links.notion} onChange={(v) => updateLink("notion", v)} />
      </Section>

      <Section title="Search targeting">
        <Field
          label="Target tracks (comma-separated)"
          value={profile.tracks.join(", ")}
          onChange={(v) => update("tracks", v.split(",").map((s) => s.trim()).filter(Boolean))}
        />
        <Field
          label="Target locations (comma-separated)"
          value={profile.targetLocations.join(", ")}
          onChange={(v) => update("targetLocations", v.split(",").map((s) => s.trim()).filter(Boolean))}
        />
        <Field label="Target seniority" value={profile.targetSeniority} onChange={(v) => update("targetSeniority", v)} />
      </Section>

      <Section title="Skills & constraints">
        <TextArea label="Skills" value={profile.skills} onChange={(v) => update("skills", v)} />
        <TextArea label="Deal-breakers / constraints" value={profile.dealbreakers} onChange={(v) => update("dealbreakers", v)} />
      </Section>

      <Section title="Backup">
        <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>
          This data lives only in this browser. Export a backup before clearing browser data or switching machines.
        </p>
        <div className="flex gap-2 items-center flex-wrap">
          <button className="btn btn-primary" onClick={downloadExport}>
            Export data (.json)
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            Import data
          </button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
        </div>
        {importMsg && <p className="text-sm mt-2" style={{ color: "var(--accent)" }}>{importMsg}</p>}
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-4 space-y-3">
      <h2 className="text-sm font-medium" style={{ color: "var(--muted)" }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="block mb-1" style={{ color: "var(--muted)" }}>
        {label}
      </span>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="block mb-1" style={{ color: "var(--muted)" }}>
        {label}
      </span>
      <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
