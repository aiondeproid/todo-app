"use client";

import { TodoItem } from "@/components/TodoItem";
import type { Todo } from "@/lib/types";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string, completed: boolean) => Promise<string | null>;
  onUpdate: (
    id: string,
    updates: { title?: string; priority?: number },
  ) => Promise<string | null>;
  onDelete: (id: string) => Promise<string | null>;
};

export function TodoList({ todos, onToggle, onUpdate, onDelete }: TodoListProps) {
  const sortedTodos = [...todos].sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  if (todos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        TODO がありません。上のフォームから追加してください。
      </div>
    );
  }

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>全 {todos.length} 件</span>
        <span>未完了 {activeCount} 件</span>
      </div>
      <ul className="space-y-3">
        {sortedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}
