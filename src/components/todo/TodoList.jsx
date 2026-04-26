"use client";

import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-black/[.12] px-6 py-10 text-center text-sm text-zinc-500 dark:border-white/[.12] dark:text-zinc-400">
        Nothing here yet. Add your first task above.
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
