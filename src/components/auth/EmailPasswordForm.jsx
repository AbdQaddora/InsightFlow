"use client";

import { useState } from "react";

export default function EmailPasswordForm({ submitLabel, onSubmit, isSubmiting }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      const result = await onSubmit({ email, password });
      if (result?.error) setError(result.error.message ?? "Something went wrong");
    } catch (err) {
      setError(err.message ?? "Something went wrong");
    } finally {
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Email</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-10 rounded-lg border border-black/[.1] bg-transparent px-3 outline-none transition focus:border-zinc-900 dark:border-white/[.12] dark:focus:border-zinc-50"
          placeholder="you@example.com"
          autoComplete="email"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Password</span>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-10 rounded-lg border border-black/[.1] bg-transparent px-3 outline-none transition focus:border-zinc-900 dark:border-white/[.12] dark:focus:border-zinc-50"
          placeholder="••••••••"
          autoComplete="current-password"
        />
      </label>
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
      <button
        type="submit"
        disabled={isSubmiting}
        className="h-10 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {isSubmiting ? "Please wait…" : submitLabel}
      </button>
    </form>
  );
}
