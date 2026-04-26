import Link from "next/link";

const tools = [
  {
    slug: "todo",
    name: "ToDo List",
    description: "Track tasks with create, toggle, and delete actions.",
    icon: "✅",
  },
  {
    slug: "chat",
    name: "Chat Bot",
    description: "Streaming chat assistant powered by Gemini.",
    icon: "💬",
  },
  {
    slug: "cv",
    name: "CV Analyzer",
    description:
      "Upload your CV to extract category, skills, and reading suggestions.",
    icon: "📄",
  },
];

export default function ToolsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tools</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Pick a tool to open.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex flex-col gap-2 rounded-2xl border border-black/[.08] bg-white p-5 transition hover:border-black/[.2] hover:shadow-sm dark:border-white/[.08] dark:bg-zinc-950 dark:hover:border-white/[.2]"
          >
            <span className="text-2xl" aria-hidden="true">
              {tool.icon}
            </span>
            <span className="font-medium">{tool.name}</span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {tool.description}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
