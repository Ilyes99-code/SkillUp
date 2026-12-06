// src/components/StatusMessage.tsx
import { AlertTriangle, Inbox } from "lucide-react";

type StatusType = "loading" | "error" | "empty";

interface StatusMessageProps {
  type: StatusType;
  message?: string;
  onRetry?: () => void;
}

const DEFAULTS: Record<StatusType, string> = {
  loading: "Chargement…",
  error: "Une erreur est survenue.",
  empty: "Aucun résultat.",
};

function StatusMessage({ type, message, onRetry }: StatusMessageProps) {
  const isError = type === "error";

  return (
    <div
      className={`flex flex-col items-center gap-3 rounded-xl px-6 py-10 text-center shadow-sm ${
        isError ? "bg-error-container text-error" : "bg-surface-lowest text-on-surface-variant"
      }`}
      role={isError ? "alert" : "status"}
    >
      {type === "loading" && (
        <span className="h-7 w-7 animate-spin rounded-full border-3 border-surface-high border-t-primary" aria-hidden="true" />
      )}
      {type === "error" && <AlertTriangle size={26} aria-hidden="true" />}
      {type === "empty" && <Inbox size={26} className="text-outline" aria-hidden="true" />}

      <p>{message || DEFAULTS[type]}</p>

      {isError && onRetry && (
        <button type="button" className="btn btn-soft" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  );
}
export default StatusMessage;
