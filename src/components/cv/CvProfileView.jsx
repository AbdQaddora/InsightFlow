"use client";

function Chip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
      {children}
    </span>
  );
}

function Section({ title, children }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function CvProfileView({ profile }) {
  if (!profile) return null;

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-black/[.08] bg-white p-5 dark:border-white/[.08] dark:bg-zinc-950">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Category
          </div>
          <h2 className="text-xl font-semibold tracking-tight">
            {profile.category}
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <Chip>{profile.seniorityLevel}</Chip>
          <Chip>{profile.experienceYears} yrs</Chip>
        </div>
      </div>

      {profile.summary && (
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {profile.summary}
        </p>
      )}

      {profile.subCategories?.length > 0 && (
        <Section title="Sub-categories">
          <div className="flex flex-wrap gap-1.5">
            {profile.subCategories.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Section>
      )}

      {profile.skills?.length > 0 && (
        <Section title={`Skills (${profile.skills.length})`}>
          <div className="flex flex-wrap gap-1.5">
            {profile.skills.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Section>
      )}

      {profile.suggestedTopics?.length > 0 && (
        <Section title="Suggested reading">
          <ul className="flex flex-col gap-2">
            {profile.suggestedTopics.map((t, i) => (
              <li
                key={i}
                className="rounded-xl border border-black/[.06] bg-zinc-50 p-3 text-sm dark:border-white/[.06] dark:bg-zinc-900/40"
              >
                <div className="font-medium">{t.topic}</div>
                {t.reason && (
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {t.reason}
                  </div>
                )}
                {Array.isArray(t.resources) && t.resources.length > 0 && (
                  <ul className="mt-2 flex flex-col gap-1">
                    {t.resources.map((r, j) => (
                      <li key={j} className="text-xs">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                        >
                          {r.title || r.url}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
