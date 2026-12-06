// src/pages/FavoritesPage.tsx
import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import StatusMessage from "../components/StatusMessage";
import ResourceCard from "../components/ResourceCard";
import type { Resource } from "../types/types";

interface FavoritesPageProps {
  favorites: Resource[];
  onToggleFavorite: (resource: Resource) => void;
}

function FavoritesPage({ favorites, onToggleFavorite }: FavoritesPageProps) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-10 lg:px-12">
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[13px] tracking-wide text-on-surface-variant uppercase">
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-secondary" />
            Espace académique / Archive personnelle
          </p>
          <h1 className="page-title mt-4 flex flex-wrap items-center gap-3">
            Mes favoris
            <span className="badge text-xs normal-case">{favorites.length} ressource(s) enregistrée(s)</span>
          </h1>
          <p className="mt-2 max-w-2xl text-base text-on-surface-variant">
            Retrouvez l'ensemble des ressources et cours que vous avez sauvegardés.
          </p>
        </div>
        <Link to="/ressources" className="btn self-start bg-surface-lowest text-on-surface shadow-sm hover:bg-surface-low md:self-auto">
          <PlusCircle size={18} aria-hidden="true" /> Parcourir les ressources
        </Link>
      </header>

      {favorites.length === 0 ? (
        <StatusMessage type="empty" message="Vous n'avez pas encore de favoris. Ajoutez-en depuis le catalogue." />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {favorites.map((r) => (
            <ResourceCard key={r.id} resource={r} compact isFavorite onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}
export default FavoritesPage;
