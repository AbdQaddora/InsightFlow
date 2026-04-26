"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AddTodoForm from "@/components/todo/AddTodoForm";
import TodoList from "@/components/todo/TodoList";
import {
  listTodos,
  createTodo,
  toggleTodo,
  deleteTodo,
} from "@/lib/todos";

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await listTodos();
      setTodos(data ?? []);
      setLoading(false);
    })();
  }, []);

  async function handleAdd({ title, description }) {
    const { data } = await createTodo({ title, description });
    if (data) setTodos((prev) => [...prev, data]);
  }

  async function handleToggle(id) {
    await toggleTodo(id);
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  async function handleDelete(id) {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/tools"
            className="text-xs text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            ← Tools
          </Link>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            ToDo List
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {loading
              ? "Loading…"
              : `${remaining} remaining · ${todos.length} total`}
          </p>
        </div>
      </div>
      <AddTodoForm onAdd={handleAdd} />
      {!loading && (
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
