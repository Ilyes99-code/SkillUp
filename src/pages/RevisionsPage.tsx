// src/pages/RevisionsPage.tsx
import { useState } from "react";
import { CheckCircle2, ClipboardList, Hourglass, TrendingUp } from "lucide-react";
import SearchInput from "../components/SearchInput";
import StatusMessage from "../components/StatusMessage";
import ProgressBar from "../components/ProgressBar";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import type { NewTask, Task, TaskStatus } from "../types/types";
import { countDone, getProgress } from "../utils/tasks";

type StatusFilter = "all" | TaskStatus;

const TABS: { key: StatusFilter; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "in_progress", label: "En cours" },
  { key: "done", label: "Terminées" },
];

interface RevisionsPageProps {
  tasks: Task[];
  onAddTask: (task: NewTask) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

function RevisionsPage({ tasks, onAddTask, onToggleTask, onDeleteTask }: RevisionsPageProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [keyword, setKeyword] = useState("");

  const done = countDone(tasks);
  const progress = getProgress(tasks);

  const count = (key: StatusFilter) =>
    key === "all" ? tasks.length : tasks.filter((t) => t.status === key).length;

  const visibleTasks = tasks.filter(
    (t) =>
      (statusFilter === "all" || t.status === statusFilter) &&
      t.title.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-10 lg:px-12">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className="page-title">Suivi des révisions &amp; Tâches</h1>
          <p className="mt-2 text-base text-on-surface-variant">
            Structurez votre temps d'étude et validez méthodiquement chaque palier de révision.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-bold tracking-wider uppercase">
          <span className="card inline-flex items-center gap-1.5 px-4 py-1.5">
            <ClipboardList size={16} aria-hidden="true" /> Total <strong className="text-base">{tasks.length}</strong>
          </span>
          <span className="card inline-flex items-center gap-1.5 bg-secondary-fixed px-4 py-1.5 text-secondary">
            <Hourglass size={16} aria-hidden="true" /> En cours <strong className="text-base">{tasks.length - done}</strong>
          </span>
          <span className="card inline-flex items-center gap-1.5 px-4 py-1.5 text-tertiary-container">
            <CheckCircle2 size={16} aria-hidden="true" /> Terminées <strong className="text-base">{done}</strong>
          </span>
        </div>
      </header>

      <section className="card flex flex-col gap-4 p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <TrendingUp size={20} className="text-primary" aria-hidden="true" /> Progression du cycle
            </h2>
            <p className="text-[13px] text-on-surface-variant">{done} sur {tasks.length} tâches finalisées</p>
          </div>
          <p className="text-[13px] text-on-surface-variant">
            <strong className="text-4xl font-extrabold tracking-tight text-primary">{progress}%</strong> complétées
          </p>
        </div>
        <ProgressBar value={progress} label="Progression des révisions" />
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">
        <TaskForm onAddTask={onAddTask} />

        <section className="flex flex-col gap-4">
          <div className="card flex flex-col gap-3 p-2 sm:flex-row sm:items-center">
            <div className="flex gap-1 rounded-lg bg-surface-low p-1" role="tablist" aria-label="Filtrer par statut">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === tab.key}
                  onClick={() => setStatusFilter(tab.key)}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[15px] font-semibold transition-all ${
                    statusFilter === tab.key ? "bg-surface-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {tab.label}
                  <span className="rounded-full bg-surface-container px-1.5 text-[11px] font-bold text-on-surface-variant">
                    {count(tab.key)}
                  </span>
                </button>
              ))}
            </div>
            <div className="sm:ml-auto sm:w-72">
              <SearchInput id="task-search" value={keyword} onChange={setKeyword} placeholder="Filtrer par mot-clé…" />
            </div>
          </div>

          {visibleTasks.length === 0 ? (
            <StatusMessage type="empty"
                           message={tasks.length === 0 ? "Aucune tâche pour le moment : ajoutez-en une avec le formulaire." : "Aucune tâche ne correspond à ce filtre."} />
          ) : (
            <ul className="flex flex-col gap-3">
              {visibleTasks.map((t) => (
                <TaskItem key={t.id} task={t} onToggle={onToggleTask} onDelete={onDeleteTask} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
export default RevisionsPage;
