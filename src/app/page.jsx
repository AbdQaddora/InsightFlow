import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-zinc-50 px-4 dark:bg-zinc-900">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Supabase Lab</h1>
        <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
          A learning sandbox. The UI is ready — the data layer is waiting for
          you to wire it up to Supabase.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/sign-in"
          className="flex h-10 items-center justify-center rounded-lg bg-zinc-900 px-5 text-sm font-medium text-zinc-50 transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Sign in
        </Link>
        <Link
          href="/tools"
          className="flex h-10 items-center justify-center rounded-lg border border-black/[.1] px-5 text-sm font-medium transition hover:bg-black/[.04] dark:border-white/[.12] dark:hover:bg-white/[.04]"
        >
          Open tools
        </Link>
      </div>
    </div>
  );
}
