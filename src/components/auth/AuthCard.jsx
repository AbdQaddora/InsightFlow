import Link from "next/link";

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.08] dark:bg-zinc-950">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>
        )}
      </div>
      {children}
      {footer && (
        <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          {footer.text}{" "}
          <Link
            href={footer.href}
            className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
          >
            {footer.linkLabel}
          </Link>
        </p>
      )}
    </div>
  );
}
