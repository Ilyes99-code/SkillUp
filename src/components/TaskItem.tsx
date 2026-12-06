// src/components/TaskItem.tsx
import { CalendarDays, CheckCircle2, Hourglass, Trash2 } from "lucide-react";
import type { Task } from "../types/types";
import { formatDate } from "../utils/tasks";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const done = task.status === "done";
  const checkboxId = `task-${task.id}`;

  return (
    <li className="card flex items-start gap-4 p-5 transition-shadow hover:shadow-md">
      <input
        id={checkboxId}
        type="checkbox"
        checked={done}
        onChange={() => onToggle(task.id)}
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-primary-container"
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-on-surface-variant">
          <span className="badge py-0.5">{task.subject}</span>
          {task.dueDate && (
            <span className="inline-flex items-center gap-1">
              <CalendarDays size={14} aria-hidden="true" /> {formatDate(task.dueDate)}
            </span>
          )}
        </div>
        <label htmlFor={checkboxId}
               className={`mt-1 block cursor-pointer text-base font-semibold ${done ? "text-outline line-through" : ""}`}>
          {task.title}
        </label>
        {task.description && <p className="mt-0.5 text-[13px] text-on-surface-variant">{task.description}</p>}
      </div>

      <span className={`hidden shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${
        done ? "bg-tertiary-fixed/60 text-tertiary-container" : "bg-secondary-fixed text-secondary"
      }`}>
        {done ? <CheckCircle2 size={14} aria-hidden="true" /> : <Hourglass size={14} aria-hidden="true" />}
        {done ? "Terminée" : "En cours"}
      </span>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Supprimer la tâche « ${task.title} »`}
        className="shrink-0 rounded-lg p-1.5 text-outline transition-colors hover:bg-error-container hover:text-error"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
}
export default TaskItem;
