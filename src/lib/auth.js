export async function signInWithPassword({ email, password }) {
  // TODO: replace with supabase.auth.signInWithPassword({ email, password })
  console.log("[auth] signInWithPassword", { email, password });
  return { data: { user: { email } }, error: null };
}

export async function signUp({ email, password }) {
  // TODO: replace with supabase.auth.signUp({ email, password })
  console.log("[auth] signUp", { email, password });
  return { data: { user: { email } }, error: null };
}

export async function signInWithOAuth({ provider }) {
  // TODO: replace with supabase.auth.signInWithOAuth({ provider })
  console.log("[auth] signInWithOAuth", { provider });
  return { data: null, error: null };
}

export async function signOut() {
  // TODO: replace with supabase.auth.signOut()
  console.log("[auth] signOut");
  return { error: null };
}
