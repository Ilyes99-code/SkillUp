// src/pages/ResourcesPage.tsx
import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import { RotateCcw, Search } from "lucide-react";
import { searchResources } from "../services/resourceService";
import SearchInput from "../components/SearchInput";
import StatusMessage from "../components/StatusMessage";
import ResourceCard from "../components/ResourceCard";
import type { Resource } from "../types/types";

const DEFAULT_QUERY = "react";

// value = Open Library subject, label = text shown to the student
const CATEGORIES = [
  { value: "", label: "Toutes les disciplines" },
  { value: "programming", label: "Informatique & Programmation" },
  { value: "mathematics", label: "Mathématiques" },
  { value: "economics", label: "Économie & Gestion" },
  { value: "law", label: "Droit" },
  { value: "biology", label: "Biologie" },
  { value: "physics", label: "Physique" },
];

interface ResourcesPageProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (resource: Resource) => void;
}

function ResourcesPage({ isFavorite, onToggleFavorite }: ResourcesPageProps) {
  const [keyword, setKeyword] = useState(DEFAULT_QUERY);   // text typed in the input
  const [query, setQuery] = useState(DEFAULT_QUERY);       // keyword actually searched (on submit)
  const [category, setCategory] = useState("");
  const [searchError, setSearchError] = useState("");

  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);               // +1 on "Réessayer" to run the effect again

  // Runs on mount, then every time the searched keyword, the category or the attempt changes
  useEffect(() => {
    const controller = new AbortController();

    async function loadResources() {
      setLoading(true);
      setError("");
      try {
        const data = await searchResources(query, category, controller.signal);
        setResources(data);
      } catch (err) {
        if (controller.signal.aborted) return; // request cancelled by the cleanup: not a real error
        setError(err instanceof Error ? err.message : "Impossible de charger les ressources.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadResources();
    // Cleanup: cancel the old request if the user starts a new search before it finishes
    return () => controller.abort();
  }, [query, category, attempt]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = keyword.trim();

    if (trimmed === "" && category === "") {
      setSearchError("Saisissez un mot-clé ou choisissez une discipline.");
      return;
    }
    if (trimmed !== "" && trimmed.length < 3) {
      setSearchError("Le mot-clé doit contenir au moins 3 caractères.");
      return;
    }
    setSearchError("");
    setQuery(trimmed);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    // The API needs at least a keyword or a subject
    if (value === "" && query === "") {
      setKeyword(DEFAULT_QUERY);
      setQuery(DEFAULT_QUERY);
    }
  };

  const handleReset = () => {
    setKeyword(DEFAULT_QUERY);
    setQuery(DEFAULT_QUERY);
    setCategory("");
    setSearchError("");
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-10 lg:px-12">
      <header>
        <span className="badge">Répertoire Open Library</span>
        <h1 className="page-title mt-2">Catalogue des ressources académiques</h1>
        <p className="mt-2 max-w-2xl text-base text-on-surface-variant">
          Recherchez des ouvrages et supports de cours, filtrez par discipline et enregistrez vos favoris.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="card flex flex-col gap-4 p-6" noValidate>
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput id="resource-search" value={keyword} onChange={setKeyword}
                       placeholder="Rechercher par titre, auteur, mot-clé…" />
          <button type="submit" className="btn btn-primary shrink-0">
            <Search size={17} aria-hidden="true" /> Rechercher
          </button>
        </div>
        {searchError && <p className="-mt-2 text-xs text-error">{searchError}</p>}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:w-72">
            <label htmlFor="resource-category" className="label">Discipline</label>
            <select id="resource-category" value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)} className="field">
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <button type="button" className="btn btn-ghost sm:ml-auto" onClick={handleReset}>
            <RotateCcw size={16} aria-hidden="true" /> Réinitialiser les filtres
          </button>
        </div>
      </form>

      {loading && <StatusMessage type="loading" message="Recherche des ressources…" />}
      {!loading && error && (
        <StatusMessage type="error" message={error} onRetry={() => setAttempt((a) => a + 1)} />
      )}
      {!loading && !error && resources.length === 0 && (
        <StatusMessage type="empty" message="Aucune ressource ne correspond à votre recherche." />
      )}

      {!loading && !error && resources.length > 0 && (
        <>
          <p className="text-[13px] text-on-surface-variant">
            <strong className="text-on-surface">{resources.length}</strong> ressource(s) trouvée(s)
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {resources.map((r) => (
              <ResourceCard key={r.id} resource={r}
                            isFavorite={isFavorite(r.id)}
                            onToggleFavorite={onToggleFavorite} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
export default ResourcesPage;
