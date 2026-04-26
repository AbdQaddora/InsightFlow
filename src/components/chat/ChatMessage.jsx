"use client";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
            : "bg-white text-zinc-900 ring-1 ring-black/[.06] dark:bg-zinc-900 dark:text-zinc-50 dark:ring-white/[.08]"
        }`}
      >
        {message.parts?.map((part, i) => {
          if (part.type === "text") {
            return (
              <p key={i} className="whitespace-pre-wrap break-words">
                {part.content}
              </p>
            );
          }
          if (part.type === "thinking") {
            const isComplete = message.parts
              .slice(i + 1)
              .some((p) => p.type === "text" && p.content);
            return (
              <details
                key={i}
                open={!isComplete}
                className="mb-2 rounded-lg bg-black/[.04] p-2 text-xs text-zinc-600 dark:bg-white/[.04] dark:text-zinc-400"
              >
                <summary className="cursor-pointer select-none font-medium">
                  {isComplete ? "Thought process" : "Thinking…"}
                </summary>
                <pre className="mt-1 whitespace-pre-wrap break-words">
                  {part.content}
                </pre>
              </details>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}
