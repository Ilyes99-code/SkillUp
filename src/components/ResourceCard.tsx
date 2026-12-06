// src/components/ResourceCard.tsx
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, BookmarkMinus, Heart, UserRound } from "lucide-react";
import type { Resource } from "../types/types";

interface ResourceCardProps {
  resource: Resource;
  isFavorite: boolean;
  onToggleFavorite: (resource: Resource) => void;
  compact?: boolean; // compact = favorites page version, without the cover
}

function ResourceCard({ resource, isFavorite, onToggleFavorite, compact = false }: ResourceCardProps) {
  const { id, title, author, category, year, coverUrl, pages, language } = resource;

  return (
    <article className="card group flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-md">
      {!compact && (
        <div className="relative h-44 overflow-hidden bg-surface-container">
          {coverUrl ? (
            <img src={coverUrl} alt={`Couverture : ${title}`} loading="lazy"
                 className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="flex h-full items-center justify-center text-outline">
              <BookOpen size={40} aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-inverse-surface/20 to-transparent" />

          {year && (
            <span className="absolute top-2 left-2 rounded-full bg-inverse-surface/80 px-2 py-0.5 font-mono text-[11px] font-bold text-surface-low">
              {year}
            </span>
          )}

          <button
            type="button"
            onClick={() => onToggleFavorite(resource)}
            aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            aria-pressed={isFavorite}
            className={`absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-surface-lowest/90 shadow-sm transition-all hover:scale-110 active:scale-95 ${
              isFavorite ? "text-error" : "text-on-surface-variant hover:text-error"
            }`}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>

          <div className="absolute right-2 bottom-2 left-2 flex items-end justify-between gap-2">
            <span className="truncate rounded bg-secondary-container/90 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-white uppercase">
              {category}
            </span>
            {pages && <span className="shrink-0 font-mono text-[11px] text-surface-low">{pages} p.</span>}
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-1 p-6">
        {compact && (
          <div className="mb-3 flex items-start justify-between gap-2">
            <span className="badge max-w-[60%] truncate">{category}</span>
            <span className="text-xs font-semibold text-on-surface-variant">
              {pages ? `${pages} pages` : language}
            </span>
          </div>
        )}

        <h3 className="line-clamp-2 text-lg leading-snug font-bold transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="flex items-center gap-1.5 text-[13px] text-on-surface-variant">
          <UserRound size={15} className="text-outline" aria-hidden="true" />
          <span className="font-medium text-on-surface">{author}</span>
          {compact && year && <span>• {year}</span>}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          {compact && (
            <button type="button" className="btn btn-ghost px-3" onClick={() => onToggleFavorite(resource)}>
              <BookmarkMinus size={17} aria-hidden="true" /> Retirer des favoris
            </button>
          )}
          <Link to={`/ressources/${id}`} className={`btn btn-soft ${compact ? "ml-auto" : "w-full"}`}>
            Consulter la ressource <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
export default ResourceCard;
