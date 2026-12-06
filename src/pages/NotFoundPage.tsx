// src/pages/NotFoundPage.tsx
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="font-mono text-6xl font-extrabold text-primary">404</p>
      <h1 className="page-title">Page introuvable</h1>
      <p className="text-base text-on-surface-variant">
        L'adresse demandée n'existe pas ou a été déplacée.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-soft" onClick={() => navigate(-1)}>
          <ArrowLeft size={17} aria-hidden="true" /> Page précédente
        </button>
        <button type="button" className="btn btn-primary" onClick={() => navigate("/")}>
          <Home size={17} aria-hidden="true" /> Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
export default NotFoundPage;
