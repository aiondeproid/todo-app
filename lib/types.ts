export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  created_at: string;
  user_id: string;
  priority: number;
};

export type TodoInsert = {
  title: string;
  priority: number;
};

export type TodoUpdate = {
  title?: string;
  completed?: boolean;
  priority?: number;
};

export const PRIORITY_LABELS: Record<number, string> = {
  1: "低",
  2: "中",
  3: "高",
};

export const PRIORITY_STYLES: Record<number, string> = {
  1: "bg-slate-100 text-slate-600",
  2: "bg-amber-100 text-amber-700",
  3: "bg-rose-100 text-rose-700",
};

export const PRIORITY_BORDER_STYLES: Record<number, string> = {
  1: "border-l-slate-300",
  2: "border-l-amber-400",
  3: "border-l-rose-500",
};
