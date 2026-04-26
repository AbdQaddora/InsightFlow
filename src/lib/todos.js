let todos = [
  {
    id: "1",
    title: "Learn Supabase Auth",
    description: "Read the docs on email/password and OAuth providers.",
    done: false,
  },
  {
    id: "2",
    title: "Set up Postgres schema for todos",
    description: "Create a todos table with title, description, done columns.",
    done: false,
  },
  {
    id: "3",
    title: "Try Row Level Security",
    description: "Write a policy that scopes rows to auth.uid().",
    done: false,
  },
];

export async function listTodos() {
  // TODO: replace with supabase.from('todos').select('*').order('created_at')
  console.log("[todos] listTodos");
  return { data: [...todos], error: null };
}

export async function createTodo({ title, description }) {
  // TODO: replace with supabase.from('todos').insert({ title, description }).select().single()
  console.log("[todos] createTodo", { title, description });
  const item = {
    id: crypto.randomUUID(),
    title,
    description: description ?? "",
    done: false,
  };
  todos = [...todos, item];
  return { data: item, error: null };
}

export async function toggleTodo(id) {
  // TODO: replace with supabase.from('todos').update({ done }).eq('id', id)
  console.log("[todos] toggleTodo", { id });
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  return { data: todos.find((t) => t.id === id), error: null };
}

export async function deleteTodo(id) {
  // TODO: replace with supabase.from('todos').delete().eq('id', id)
  console.log("[todos] deleteTodo", { id });
  todos = todos.filter((t) => t.id !== id);
  return { data: null, error: null };
}
