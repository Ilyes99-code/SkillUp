// src/pages/HomePage.tsx
import { Link } from "react-router-dom";
import {
  ArrowRight, Bookmark, Bot, ChartNoAxesColumnIncreasing, ClipboardCheck,
  FolderOpen, Hourglass, Lightbulb,
} from "lucide-react";
import Hero from "../components/Hero";
import DashboardCard from "../components/DashboardCard";
import StatusMessage from "../components/StatusMessage";
import type { Resource, Task } from "../types/types";
import { countDone, formatDate, getProgress } from "../utils/tasks";

const SHORTCUTS = [
  { to: "/ressources", title: "Catalogue de cours", text: "Recherchez des ouvrages et supports par discipline.", icon: FolderOpen },
  { to: "/favoris", title: "Fiches & Favoris", text: "Retrouvez les ressources que vous avez enregistrées.", icon: Bookmark },
  { to: "/assistant", title: "Assistant IA", text: "Posez une question de cours et obtenez une explication claire.", icon: Bot },
];

interface HomePageProps {
  tasks: Task[];
  favorites: Resource[];
}

function HomePage({ tasks, favorites }: HomePageProps) {
  const done = countDone(tasks);
  const inProgress = tasks.length - done;
  const progress = getProgress(tasks);
  const recentTasks = tasks.slice(-3).reverse();

  return (
    <>
      <Hero />

      <section className="mx-auto w-full max-w-6xl px-4 py-8 lg:px-12" aria-labelledby="dashboard-title">
        <p className="text-[11px] font-bold tracking-wider text-secondary uppercase">Tableau de bord personnel</p>
        <h2 id="dashboard-title" className="mt-1 text-2xl font-bold tracking-tight md:text-[28px]">
          Vue d'ensemble de votre activité
        </h2>
        <p className="mt-1 text-[13px] text-on-surface-variant">Indicateurs d'apprentissage et synthèse de vos révisions.</p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <DashboardCard title="Favoris" value={favorites.length} icon={Bookmark}
                         description="Ressources enregistrées pour plus tard."
                         to="/favoris" actionLabel="Voir mes favoris" />
          <DashboardCard title="Révisions terminées" value={`${done} / ${tasks.length}`} icon={ClipboardCheck}
                         description="Tâches de révision marquées comme terminées."
                         to="/revisions" actionLabel="Organiser mes révisions" />
          <DashboardCard title="En cours" value={inProgress} icon={Hourglass}
                         description={inProgress === 0 ? "Tout est à jour." : "Tâches à terminer prochainement."}
                         to="/revisions" actionLabel="Voir les tâches" />
          <DashboardCard title="Progression générale" value={`${progress} %`} icon={ChartNoAxesColumnIncreasing}
                         description="Avancement global de vos objectifs."
                         to="/revisions" actionLabel="Consulter ma progression" progress={progress} />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 lg:grid-cols-3 lg:px-12">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Dernières révisions</h2>
              <p className="text-[13px] text-on-surface-variant">Reprenez là où vous vous étiez arrêté.</p>
            </div>
            <Link to="/revisions" className="inline-flex items-center gap-1 text-[13px] font-semibold text-secondary hover:underline">
              Tout afficher <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <StatusMessage type="empty" message="Aucune tâche pour le moment. Ajoutez-en depuis la page Révisions." />
          ) : (
            <ul className="card divide-y divide-surface-container overflow-hidden">
              {recentTasks.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-surface">
                  <div className="min-w-0">
                    <h3 className={`truncate font-semibold ${t.status === "done" ? "text-outline line-through" : ""}`}>{t.title}</h3>
                    <div className="mt-2 flex items-center gap-2.5">
                      <span className="badge py-0.5">{t.subject}</span>
                      {t.dueDate && <small className="font-mono text-xs text-outline">Échéance : {formatDate(t.dueDate)}</small>}
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    t.status === "done" ? "bg-tertiary-fixed/60 text-tertiary-container" : "bg-secondary-fixed text-secondary"
                  }`}>
                    {t.status === "done" ? "Terminée" : "En cours"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside>
          <h2 className="text-lg font-semibold">Raccourcis rapides</h2>
          <p className="text-[13px] text-on-surface-variant">Modules d'accès immédiat</p>

          <div className="mt-4 flex flex-col gap-4">
            {SHORTCUTS.map(({ to, title, text, icon: Icon }) => (
              <Link key={to} to={to} className="card group flex gap-4 p-5 transition-all hover:-translate-y-px hover:shadow-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container text-primary">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold group-hover:text-primary">{title}</span>
                  <span className="mt-0.5 block text-[13px] text-on-surface-variant">{text}</span>
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-4 flex gap-2 rounded-xl bg-surface-low p-4 text-[13px] text-on-surface-variant">
            <Lightbulb size={18} className="shrink-0 text-primary" aria-hidden="true" />
            <span><strong className="text-on-surface">Conseil :</strong> la répétition espacée augmente la rétention. Planifiez une révision demain matin.</span>
          </p>
        </aside>
      </section>
    </>
  );
}
export default HomePage;
