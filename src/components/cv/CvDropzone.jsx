"use client";

import { useRef, useState } from "react";

const ACCEPT = ".pdf,.txt,.md,application/pdf,text/plain,text/markdown";

export default function CvDropzone({ onFile, disabled }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");

  function handleFiles(files) {
    const file = files?.[0];
    if (!file) return;
    setFileName(file.name);
    onFile(file);
  }

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        if (disabled) return;
        handleFiles(e.dataTransfer.files);
      }}
      className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition ${
        dragOver
          ? "border-zinc-900 bg-zinc-100 dark:border-zinc-50 dark:bg-zinc-900"
          : "border-black/[.12] bg-white hover:border-black/[.25] dark:border-white/[.12] dark:bg-zinc-950 dark:hover:border-white/[.25]"
      } ${disabled ? "pointer-events-none opacity-60" : ""}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
        disabled={disabled}
      />
      <span className="text-3xl" aria-hidden="true">📄</span>
      <span className="text-sm font-medium">
        {fileName || "Drop your CV or click to browse"}
      </span>
      <span className="text-xs text-zinc-500 dark:text-zinc-400">
        PDF, TXT, or MD · up to 10MB
      </span>
    </label>
  );
}
