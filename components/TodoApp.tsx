"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { AuthForm } from "@/components/AuthForm";
import { Header } from "@/components/Header";
import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";
import { createClient } from "@/lib/supabase/client";
import type { Todo } from "@/lib/types";

export function TodoApp() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTodos = useCallback(async () => {
    if (!supabase) return;

    const { data, error: fetchError } = await supabase
      .from("todos")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      return;
    }

    setTodos(data ?? []);
    setError(null);
  }, [supabase]);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  useEffect(() => {
    if (!supabase) return;

    const client = supabase;
    let mounted = true;

    async function init() {
      const {
        data: { user: currentUser },
      } = await client.auth.getUser();

      if (!mounted) return;

      setUser(currentUser);
      if (currentUser) {
        await loadTodos();
      }
      setLoading(false);
    }

    void init();

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange(async (_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        await loadTodos();
      } else {
        setTodos([]);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase, loadTodos]);

  async function handleSignIn(email: string, password: string) {
    if (!supabase) return "接続の準備中です。";
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return signInError?.message ?? null;
  }

  async function handleSignUp(email: string, password: string) {
    if (!supabase) return "接続の準備中です。";
    const { error: signUpError } = await supabase.auth.signUp({ email, password });
    return signUpError?.message ?? null;
  }

  async function handleSignOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setTodos([]);
  }

  async function handleAdd(title: string, priority: number) {
    if (!supabase) return "接続の準備中です。";
    if (!user) return "ログインが必要です。";

    const { error: insertError } = await supabase.from("todos").insert({
      title,
      priority,
      user_id: user.id,
    });

    if (insertError) return insertError.message;

    await loadTodos();
    return null;
  }

  async function handleToggle(id: string, completed: boolean) {
    if (!supabase) return "接続の準備中です。";
    const { error: updateError } = await supabase
      .from("todos")
      .update({ completed })
      .eq("id", id);

    if (updateError) return updateError.message;

    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, completed } : todo)),
    );
    return null;
  }

  async function handleUpdate(
    id: string,
    updates: { title?: string; priority?: number },
  ) {
    if (!supabase) return "接続の準備中です。";
    const { error: updateError } = await supabase
      .from("todos")
      .update(updates)
      .eq("id", id);

    if (updateError) return updateError.message;

    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo)),
    );
    return null;
  }

  async function handleDelete(id: string) {
    if (!supabase) return "接続の準備中です。";
    const { error: deleteError } = await supabase.from("todos").delete().eq("id", id);

    if (deleteError) return deleteError.message;

    setTodos((current) => current.filter((todo) => todo.id !== id));
    return null;
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        読み込み中...
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <AuthForm onSignIn={handleSignIn} onSignUp={handleSignUp} />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header email={user.email ?? ""} onSignOut={handleSignOut} />
      <main className="mx-auto max-w-3xl space-y-6 p-6">
        {error ? (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}
        <TodoForm onAdd={handleAdd} />
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}
