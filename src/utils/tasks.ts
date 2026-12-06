// src/utils/tasks.ts
import type { Task } from "../types/types";

export function countDone(tasks: Task[]): number {
  return tasks.filter((t) => t.status === "done").length;
}

// Percentage of finished tasks, between 0 and 100
export function getProgress(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  return Math.round((countDone(tasks) / tasks.length) * 100);
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
}
