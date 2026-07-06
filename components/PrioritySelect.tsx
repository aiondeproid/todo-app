import { PRIORITY_LABELS } from "@/lib/types";

type PrioritySelectProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
};

export function PrioritySelect({
  value,
  onChange,
  className = "",
  disabled = false,
}: PrioritySelectProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      className={`rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 ${className}`}
    >
      {Object.entries(PRIORITY_LABELS).map(([level, label]) => (
        <option key={level} value={level}>
          {label}
        </option>
      ))}
    </select>
  );
}
