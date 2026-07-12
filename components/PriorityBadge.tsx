import { PRIORITY_LABELS, PRIORITY_STYLES } from "@/lib/types";

type PriorityBadgeProps = {
  priority: number;
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[priority] ?? PRIORITY_STYLES[1]}`}
    >
      {PRIORITY_LABELS[priority] ?? PRIORITY_LABELS[1]}
    </span>
  );
}
