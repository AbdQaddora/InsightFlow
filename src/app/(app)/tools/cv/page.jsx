"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CvDropzone from "@/components/cv/CvDropzone";
import CvProfileView from "@/components/cv/CvProfileView";
import {
  loadCvProfile,
  saveCvProfile,
  clearCvProfile,
} from "@/lib/cvProfile";

export default function CvPage() {
  const [file, setFile] = useState(null);
  const [profile, setProfile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");

  useEffect(() => {
    setProfile(loadCvProfile());
  }, []);

  async function analyze() {
    if (!file) return;
    setAnalyzing(true);
    setError("");
    setWarning("");

    const form = new FormData();
    form.append("file", file);

    try {
      const res = await fetch("/api/cv/analyze", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Analysis failed");
        return;
      }
      saveCvProfile(data.profile);
      setProfile(data.profile);
      setFile(null);
      if (data.topicsError) setWarning(data.topicsError);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setAnalyzing(false);
    }
  }

  function reset() {
    clearCvProfile();
    setProfile(null);
    setFile(null);
    setError("");
    setWarning("");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <Link
            href="/tools"
            className="text-xs text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            ← Tools
          </Link>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            CV Analyzer
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Upload your CV and we&apos;ll extract your category, skills, and
            reading suggestions.
          </p>
        </div>
        {profile && (
          <button
            type="button"
            onClick={reset}
            className="h-8 rounded-lg border border-black/[.1] px-3 text-xs font-medium transition hover:bg-black/[.04] dark:border-white/[.12] dark:hover:bg-white/[.04]"
          >
            Re-analyze
          </button>
        )}
      </div>

      {!profile && (
        <>
          <CvDropzone onFile={setFile} disabled={analyzing} />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={analyze}
              disabled={!file || analyzing}
              className="h-10 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {analyzing ? "Analyzing…" : "Analyze CV"}
            </button>
          </div>
        </>
      )}

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/[.06] px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {warning && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/[.06] px-3 py-2 text-sm text-amber-700 dark:text-amber-400">
          {warning}
        </div>
      )}

      {profile && <CvProfileView profile={profile} />}
    </div>
  );
}
