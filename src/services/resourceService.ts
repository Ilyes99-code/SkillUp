// src/services/resourceService.ts
// Resources come from the public Open Library API: https://openlibrary.org/developers/api
import type { Resource, ResourceDetails } from "../types/types";

const BASE_URL = "https://openlibrary.org";
const FIELDS = "key,title,author_name,first_publish_year,cover_i,number_of_pages_median,language,publisher,subject";

// Shape of one result of /search.json (only the fields we ask for)
interface SearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  number_of_pages_median?: number;
  language?: string[];
  publisher?: string[];
  subject?: string[];
}

interface SearchResponse {
  docs: SearchDoc[];
}

// Shape of /works/{id}.json: the description is either a string or an object
interface WorkResponse {
  description?: string | { value: string };
  subjects?: string[];
}

function getCoverUrl(coverId?: number): string {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : "";
}

function getLanguage(codes: string[] = []): string {
  if (codes.includes("fre")) return "Français";
  if (codes.includes("eng")) return "Anglais";
  return codes[0]?.toUpperCase() ?? "Non précisée";
}

function toResource(doc: SearchDoc): Resource {
  return {
    id: doc.key.replace("/works/", ""),
    title: doc.title,
    author: doc.author_name?.[0] ?? "Auteur inconnu",
    category: doc.subject?.[0] ?? "Non classé",
    year: doc.first_publish_year ?? null,
    coverUrl: getCoverUrl(doc.cover_i),
    pages: doc.number_of_pages_median ?? null,
    language: getLanguage(doc.language),
    publisher: doc.publisher?.[0] ?? "Non précisé",
  };
}

export async function searchResources(keyword: string, subject: string, signal?: AbortSignal): Promise<Resource[]> {
  const params = new URLSearchParams({ fields: FIELDS, limit: "24" });
  if (keyword) params.set("q", keyword);
  if (subject) params.set("subject", subject);

  const response = await fetch(`${BASE_URL}/search.json?${params}`, { signal });
  // fetch() does not reject on 404 / 500, so the status must be checked by hand
  if (!response.ok) throw new Error(`Le serveur a répondu avec une erreur (${response.status}).`);

  const data: SearchResponse = await response.json();
  return data.docs.map(toResource);
}

export async function getResourceById(id: string, signal?: AbortSignal): Promise<ResourceDetails> {
  // Two requests in parallel: the search gives author / pages / publisher, the work gives the description
  const [searchResponse, workResponse] = await Promise.all([
    fetch(`${BASE_URL}/search.json?q=key:/works/${id}&fields=${FIELDS}&limit=1`, { signal }),
    fetch(`${BASE_URL}/works/${id}.json`, { signal }),
  ]);

  if (workResponse.status === 404) throw new Error("Ressource introuvable.");
  if (!searchResponse.ok || !workResponse.ok) throw new Error("Impossible de charger la ressource.");

  const search: SearchResponse = await searchResponse.json();
  const work: WorkResponse = await workResponse.json();
  if (search.docs.length === 0) throw new Error("Ressource introuvable.");

  const description = typeof work.description === "string" ? work.description : work.description?.value;

  return {
    ...toResource(search.docs[0]),
    description: description ?? "Aucune description n'est disponible pour cette ressource.",
    subjects: work.subjects?.slice(0, 6) ?? [],
  };
}
