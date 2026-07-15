"use client";

import { useEffect, useState } from "react";

interface LoadedFile {
  name: string;
  url: string;
}

export default function PreviewPage() {
  const [cv, setCv] = useState<LoadedFile | null>(null);
  const [cover, setCover] = useState<LoadedFile | null>(null);

  useEffect(() => {
    return () => {
      if (cv) URL.revokeObjectURL(cv.url);
      if (cover) URL.revokeObjectURL(cover.url);
    };
  }, [cv, cover]);

  function load(e: React.ChangeEvent<HTMLInputElement>, setter: (f: LoadedFile) => void) {
    const file = e.target.files?.[0];
    if (!file) return;
    setter({ name: file.name, url: URL.createObjectURL(file) });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Preview CV & cover letter</h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Open the PDFs that <code>/apply</code> generated (in <code>cv/</code> and{" "}
          <code>cover_letters/</code>) to review them side by side. Files are read locally in your
          browser and never uploaded anywhere.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <PreviewPane label="CV" hint="cv/main_<company>.pdf" file={cv} onLoad={(e) => load(e, setCv)} />
        <PreviewPane
          label="Cover letter"
          hint="cover_letters/cover_<company>_<role>.pdf"
          file={cover}
          onLoad={(e) => load(e, setCover)}
        />
      </div>
    </div>
  );
}

function PreviewPane({
  label,
  hint,
  file,
  onLoad,
}: {
  label: string;
  hint: string;
  file: LoadedFile | null;
  onLoad: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="card p-4 flex flex-col gap-3" style={{ minHeight: 520 }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-medium">{label}</h2>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            {file ? file.name : hint}
          </p>
        </div>
        <label className="btn cursor-pointer">
          Choose PDF
          <input type="file" accept="application/pdf" className="hidden" onChange={onLoad} />
        </label>
      </div>
      {file ? (
        <object data={file.url} type="application/pdf" className="w-full flex-1 rounded-md" style={{ border: "1px solid var(--border)" }}>
          <p className="text-sm p-4" style={{ color: "var(--muted)" }}>
            Your browser can&apos;t preview this PDF inline.{" "}
            <a href={file.url} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
              Open it in a new tab
            </a>
            .
          </p>
        </object>
      ) : (
        <div
          className="flex-1 flex items-center justify-center text-sm rounded-md"
          style={{ color: "var(--muted)", border: "1px dashed var(--border)" }}
        >
          No file loaded
        </div>
      )}
    </div>
  );
}
