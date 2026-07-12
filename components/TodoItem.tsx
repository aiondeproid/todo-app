"use client";

import { useState } from "react";
import { PRIORITY_BORDER_STYLES, type Todo } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { PriorityBadge } from "@/components/PriorityBadge";
import { PrioritySelect } from "@/components/PrioritySelect";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<string | null>;
  onUpdate: (
    id: string,
    updates: { title?: string; priority?: number },
  ) => Promise<string | null>;
  onDelete: (id: string) => Promise<string | null>;
};

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [priority, setPriority] = useState(String(todo.priority));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    if (!title.trim()) return;

    setLoading(true);
    setError(null);
    const message = await onUpdate(todo.id, {
      title: title.trim(),
      priority: Number(priority),
    });
    if (message) {
      setError(message);
    } else {
      setEditing(false);
    }
    setLoading(false);
  }

  async function handleToggle() {
    setLoading(true);
    setError(null);
    const message = await onToggle(todo.id, !todo.completed);
    if (message) setError(message);
    setLoading(false);
  }

  async function handleDelete() {
    setLoading(true);
    setError(null);
    const message = await onDelete(todo.id);
    if (message) setError(message);
    setLoading(false);
  }

  return (
    <li
      className={`rounded-xl border border-slate-200 border-l-4 bg-white p-4 shadow-sm ${PRIORITY_BORDER_STYLES[todo.priority] ?? PRIORITY_BORDER_STYLES[1]}`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          disabled={loading || editing}
          className="mt-1 h-4 w-4 rounded border-slate-300"
        />

        <div className="flex-1">
          {editing ? (
            <div className="space-y-3">
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
              />
              <PrioritySelect value={priority} onChange={setPriority} />
              <div className="flex gap-2">
                <Button onClick={handleSave} disabled={loading || !title.trim()}>
                  保存
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEditing(false);
                    setTitle(todo.title);
                    setPriority(String(todo.priority));
                    setError(null);
                  }}
                  disabled={loading}
                >
                  キャンセル
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={`text-sm font-medium ${todo.completed ? "text-slate-400 line-through" : "text-slate-900"}`}
                >
                  {todo.title}
                </p>
                <PriorityBadge priority={todo.priority} />
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {new Date(todo.created_at).toLocaleString("ja-JP")}
              </p>
            </>
          )}
        </div>

        {!editing ? (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setEditing(true)} disabled={loading}>
              編集
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={loading}>
              削除
            </Button>
          </div>
        ) : null}
      </div>

      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
    </li>
  );
}
