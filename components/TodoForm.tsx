"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type TodoFormProps = {
  onAdd: (title: string, priority: number) => Promise<string | null>;
};

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("1");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    setError(null);
    const message = await onAdd(title.trim(), Number(priority));
    if (message) {
      setError(message);
    } else {
      setTitle("");
      setPriority("1");
    }
    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input
            label="新しい TODO"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="例: 牛乳を買う"
          />
        </div>
        <label className="flex flex-col gap-1 text-sm sm:w-28">
          <span className="font-medium text-slate-700">優先度</span>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          >
            <option value="1">低</option>
            <option value="2">中</option>
            <option value="3">高</option>
          </select>
        </label>
        <Button type="submit" disabled={loading || !title.trim()}>
          追加
        </Button>
      </div>
      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
    </form>
  );
}
