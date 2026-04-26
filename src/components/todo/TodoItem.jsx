"use client";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-black/[.06] bg-white px-4 py-3 dark:border-white/[.08] dark:bg-zinc-950">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="mt-1 h-4 w-4 cursor-pointer rounded border-black/20 accent-zinc-900 dark:accent-zinc-50"
        aria-label={`Toggle ${todo.title}`}
      />
      <div className="flex flex-1 flex-col gap-0.5">
        <span
          className={
            todo.done
              ? "text-sm font-medium text-zinc-400 line-through dark:text-zinc-500"
              : "text-sm font-medium"
          }
        >
          {todo.title}
        </span>
        {todo.description && (
          <span
            className={
              todo.done
                ? "text-xs text-zinc-400 line-through dark:text-zinc-600"
                : "text-xs text-zinc-500 dark:text-zinc-400"
            }
          >
            {todo.description}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="rounded-md px-2 py-1 text-xs text-zinc-500 transition hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
        aria-label="Delete"
      >
        Delete
      </button>
    </li>
  );
}
