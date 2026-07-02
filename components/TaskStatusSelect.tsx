"use client";

import { updateStatus } from "@/app/dashboard/tasks/actions";

const STATUS_STYLES: Record<string, string> = {
  todo:        "bg-elevated text-secondary border-border",
  in_progress: "bg-accentSoft text-accentText border-accent/30",
  done:        "bg-success/10 text-success border-success/20",
};

export default function TaskStatusSelect({ taskId, status }: { taskId: string; status: string }) {
  return (
    <select
      defaultValue={status}
      onChange={(e) => updateStatus(taskId, e.target.value)}
      className={`text-xs font-mono rounded-full border px-3 py-1 w-auto cursor-pointer ${STATUS_STYLES[status] ?? ""}`}
      style={{ width: "auto" }}
    >
      <option value="todo">To do</option>
      <option value="in_progress">In progress</option>
      <option value="done">Done ✓</option>
    </select>
  );
}
