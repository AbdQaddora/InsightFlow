"use client";

import { useState } from "react";

export default function AddTodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    setSubmitting(true);
    await onAdd({ title: t, description: description.trim() });
    setTitle("");
    setDescription("");
    setSubmitting(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-xl border border-black/[.08] bg-white p-4 dark:border-white/[.08] dark:bg-zinc-950"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="h-10 rounded-lg border border-black/[.1] bg-transparent px-3 text-sm outline-none transition focus:border-zinc-900 dark:border-white/[.12] dark:focus:border-zinc-50"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        rows={2}
        className="resize-none rounded-lg border border-black/[.1] bg-transparent px-3 py-2 text-sm outline-none transition focus:border-zinc-900 dark:border-white/[.12] dark:focus:border-zinc-50"
      />
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          className="h-10 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Add
        </button>
      </div>
    </form>
  );
}
