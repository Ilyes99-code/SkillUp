// src/pages/ResourceDetailPage.tsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Heart } from "lucide-react";
import { getResourceById } from "../services/resourceService";
import StatusMessage from "../components/StatusMessage";
import type { ResourceDetails } from "../types/types";

interface ResourceDetailPageProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (resource: ResourceDetails) => void;
}

function ResourceDetailPage({ isFavorite, onToggleFavorite }: ResourceDetailPageProps) {
  const { id = "" } = useParams(); // the ":id" part of /ressources/:id
  const [resource, setResource] = useState<ResourceDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  // Runs again when the id in the URL changes
  useEffect(() => {
    const controller = new AbortController();

    async function loadResource() {
      setLoading(true);
      setError("");
      try {
        const data = await getResourceById(id, controller.signal);
        setResource(data);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Impossible de charger la ressource.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadResource();
    return () => controller.abort();
  }, [id, attempt]);

  const favorite = isFavorite(id);

  return (
    <div className="mx-auto flex w-full max-w-[900px] flex-col gap-6 px-4 py-10">
      <Link to="/ressources"
            className="group inline-flex items-center gap-1.5 self-start text-base font-semibold text-primary-container transition-colors hover:text-secondary">
        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
        Retour au catalogue
      </Link>

      {loading && <StatusMessage type="loading" message="Chargement de la ressource…" />}
      {!loading && error && <StatusMessage type="error" message={error} onRetry={() => setAttempt((a) => a + 1)} />}

      {!loading && !error && resource && (
        <article className="card flex flex-col gap-6 border border-surface-high/60 p-6 md:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row">
            <div className="flex w-44 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-surface-high bg-surface-container shadow-md sm:w-48">
              {resource.coverUrl ? (
                <img src={resource.coverUrl} alt={`Couverture : ${resource.title}`} className="h-auto w-full object-cover" />
              ) : (
                <BookOpen size={48} className="my-20 text-outline" aria-hidden="true" />
              )}
            </div>

            <div className="flex flex-1 flex-col gap-1 self-stretch">
              <div className="flex flex-wrap gap-1">
                <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-on-primary uppercase">
                  {resource.category}
                </span>
                {resource.year && (
                  <span className="rounded-full bg-surface-highest px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase">
                    {resource.year}
                  </span>
                )}
              </div>
              <h1 className="mt-1 text-[22px] leading-[30px] font-extrabold tracking-tight sm:text-[28px] sm:leading-9">
                {resource.title}
              </h1>
              <p className="mt-1 text-[13px] text-on-surface-variant">
                <span className="font-semibold text-on-surface">Par {resource.author}</span> — {resource.publisher}
              </p>
              {resource.year && (
                <p className="text-[13px] text-outline">Année de publication : {resource.year}</p>
              )}

              <button
                type="button"
                onClick={() => onToggleFavorite(resource)}
                aria-pressed={favorite}
                className={`btn mt-4 self-start px-4 text-base shadow-sm sm:mt-auto ${
                  favorite ? "bg-primary-container text-on-primary" : "bg-surface-container text-primary-container hover:bg-surface-high"
                }`}
              >
                <Heart size={20} fill={favorite ? "currentColor" : "none"} aria-hidden="true" />
                {favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
              </button>
            </div>
          </div>

          <section className="flex flex-col gap-2 border-t border-surface-high pt-6">
            <h2 className="text-lg font-bold">Description</h2>
            <p className="leading-relaxed whitespace-pre-line text-on-surface-variant">{resource.description}</p>
            {resource.subjects.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {resource.subjects.map((s) => (
                  <li key={s} className="badge py-0.5 normal-case">{s}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="flex flex-col gap-2 border-t border-surface-high pt-6">
            <h2 className="text-[11px] font-bold tracking-wider text-outline uppercase">Informations complémentaires</h2>
            <dl className="grid grid-cols-2 gap-4 rounded-lg bg-surface-low/50 p-4 sm:grid-cols-4">
              <div>
                <dt className="text-[11px] font-bold text-outline">Éditeur</dt>
                <dd className="text-[13px] font-semibold">{resource.publisher}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold text-outline">Nombre de pages</dt>
                <dd className="text-[13px] font-semibold">{resource.pages ? `${resource.pages} pages` : "Non précisé"}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold text-outline">Langue</dt>
                <dd className="text-[13px] font-semibold">{resource.language}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold text-outline">Source</dt>
                <dd className="text-[13px] font-semibold">
                  <a href={`https://openlibrary.org/works/${resource.id}`} target="_blank" rel="noreferrer"
                     className="text-secondary hover:underline">
                    Open Library
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </article>
      )}
    </div>
  );
}
export default ResourceDetailPage;
