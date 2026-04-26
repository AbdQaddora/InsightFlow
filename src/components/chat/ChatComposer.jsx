"use client";

import { useState } from "react";

export default function ChatComposer({ onSend, isLoading, onStop }) {
  const [input, setInput] = useState("");

  function submit() {
    const text = input.trim();
    if (!text || isLoading) return;
    onSend(text);
    setInput("");
  }

  return (
    <div className="flex items-end gap-2 rounded-2xl border border-black/[.08] bg-white p-2 dark:border-white/[.08] dark:bg-zinc-950">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        rows={1}
        placeholder="Ask anything…"
        disabled={isLoading}
        className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-zinc-400 disabled:opacity-50"
      />
      {isLoading ? (
        <button
          type="button"
          onClick={onStop}
          className="h-10 rounded-lg border border-black/[.1] px-3 text-xs font-medium transition hover:bg-black/[.04] dark:border-white/[.12] dark:hover:bg-white/[.04]"
        >
          Stop
        </button>
      ) : (
        <button
          type="button"
          onClick={submit}
          disabled={!input.trim()}
          className="h-10 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Send
        </button>
      )}
    </div>
  );
}
