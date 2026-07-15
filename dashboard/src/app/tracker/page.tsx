"use client";

import { useState } from "react";
import { useTracker } from "@/lib/storage";
import { TrackerEntry, TrackerStatus } from "@/lib/types";

const COLUMNS: { key: TrackerStatus; label: string }[] = [
  { key: "wishlist", label: "Wishlist" },
  { key: "applied", label: "Applied" },
  { key: "interviewing", label: "Interviewing" },
  { key: "offer", label: "Offer" },
  { key: "rejected", label: "Rejected" },
];

export default function TrackerPage() {
  const [tracker, setTracker] = useTracker();
  const [dragId, setDragId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ company: "", role: "", source: "" });

  function moveTo(id: string, status: TrackerStatus) {
    setTracker(
      tracker.map((t) =>
        t.id === id ? { ...t, status, updatedAt: new Date().toISOString().slice(0, 10) } : t
      )
    );
  }

  function updateNotes(id: string, notes: string) {
    setTracker(tracker.map((t) => (t.id === id ? { ...t, notes } : t)));
  }

  function removeEntry(id: string) {
    setTracker(tracker.filter((t) => t.id !== id));
  }

  function addEntry() {
    if (!form.company || !form.role) return;
    const entry: TrackerEntry = {
      id: `manual-${Date.now()}`,
      company: form.company,
      role: form.role,
      status: "wishlist",
      source: form.source || "manual",
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setTracker([entry, ...tracker]);
    setForm({ company: "", role: "", source: "" });
    setShowAdd(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Application tracker</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            Drag cards between columns, or use the buttons on each card.
          </p>
        </div>
        <button className="btn" onClick={() => setShowAdd((v) => !v)}>
          {showAdd ? "Close" : "+ Add application"}
        </button>
      </div>

      {showAdd && (
        <div className="card p-4 grid sm:grid-cols-3 gap-3">
          <input
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
          />
          <input
            placeholder="Role"
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
          />
          <div className="flex gap-2">
            <input
              placeholder="Source (optional)"
              value={form.source}
              onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
            />
            <button className="btn btn-primary shrink-0" onClick={addEntry}>
              Add
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-start">
        {COLUMNS.map((col) => {
          const entries = tracker.filter((t) => t.status === col.key);
          return (
            <div
              key={col.key}
              className="card p-3 min-h-[160px]"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragId) moveTo(dragId, col.key);
                setDragId(null);
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium">{col.label}</h3>
                <span className="chip">{entries.length}</span>
              </div>
              <div className="space-y-2">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    draggable
                    onDragStart={() => setDragId(entry.id)}
                    className="rounded-md p-2.5 text-sm cursor-grab active:cursor-grabbing"
                    style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
                  >
                    <div className="font-medium">{entry.role}</div>
                    <div style={{ color: "var(--muted)" }}>{entry.company}</div>
                    <textarea
                      placeholder="Notes..."
                      value={entry.notes || ""}
                      onChange={(e) => updateNotes(entry.id, e.target.value)}
                      className="mt-2 text-xs"
                      rows={2}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[11px]" style={{ color: "var(--muted)" }}>
                        {entry.updatedAt}
                      </span>
                      <button
                        onClick={() => removeEntry(entry.id)}
                        className="text-[11px]"
                        style={{ color: "var(--danger)" }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
