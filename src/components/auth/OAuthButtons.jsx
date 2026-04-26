"use client";

import { signInWithOAuth } from "@/lib/auth";

const providers = [
  { id: "google", label: "Continue with Google" },
  { id: "github", label: "Continue with GitHub" },
];

export default function OAuthButtons() {
  async function handleClick(provider) {
    await signInWithOAuth({ provider });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="my-4 flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="h-px flex-1 bg-black/[.08] dark:bg-white/[.08]" />
        <span>or</span>
        <span className="h-px flex-1 bg-black/[.08] dark:bg-white/[.08]" />
      </div>
      {providers.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => handleClick(p.id)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-black/[.1] bg-transparent px-4 text-sm font-medium transition hover:bg-black/[.04] dark:border-white/[.12] dark:hover:bg-white/[.04]"
        >
          <ProviderIcon provider={p.id} />
          {p.label}
        </button>
      ))}
    </div>
  );
}

function ProviderIcon({ provider }) {
  if (provider === "google") {
    return (
      <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.8 32.8 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.2 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 7.2 29.4 5 24 5 16.3 5 9.7 9.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 43c5.3 0 10.1-2 13.7-5.3l-6.3-5.3C29.3 34.2 26.8 35 24 35c-5.3 0-9.7-3.2-11.3-7.8l-6.6 5.1C9.4 39 16.1 43 24 43z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4 5.5l6.3 5.3c-.4.4 6.4-4.7 6.4-14.3 0-1.2-.1-2.4-.4-3.5z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.71 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.44-2.7 5.41-5.27 5.7.42.36.8 1.08.8 2.18v3.23c0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}
