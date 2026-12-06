// src/components/QuestionForm.tsx
import { useState } from "react";
import type { KeyboardEvent, SubmitEvent } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

const MAX = 1000;
const SUGGESTIONS = [
  "Quelle est la différence entre props et state en React ?",
  "Quel est le rôle des dépendances dans useEffect ?",
  "Pourquoi ne faut-il pas utiliser push() sur un state ?",
];

interface QuestionFormProps {
  onSubmit: (question: string) => void;
  loading: boolean;
}

function QuestionForm({ onSubmit, loading }: QuestionFormProps) {
  const [question, setQuestion] = useState("");
  const canSubmit = question.trim().length > 0 && !loading;

  const submit = () => {
    if (!canSubmit) return;
    onSubmit(question.trim());
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    submit();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter submits, Shift+Enter inserts a new line
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form className="card flex flex-col gap-4 p-6" onSubmit={handleSubmit}>
      <div>
        <p className="mb-2 text-[11px] font-bold tracking-wider text-on-surface-variant uppercase">Suggestions :</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => setQuestion(s)}
                    className="rounded-full bg-surface-container px-3 py-1 text-[13px] font-medium text-on-surface-variant transition-colors hover:bg-surface-high hover:text-primary">
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="question" className="sr-only">Votre question</label>
        <textarea
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={MAX}
          rows={5}
          placeholder="Ex. Expliquez la différence entre props et state…"
          className="field resize-none p-4"
        />
        <div className="mt-1 flex justify-between font-mono text-xs text-outline">
          <span>Entrée pour envoyer, Maj + Entrée pour un saut de ligne</span>
          <span>{question.length} / {MAX}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-[13px] text-on-surface-variant">
          <ShieldCheck size={16} aria-hidden="true" /> Réponse générée par IA : vérifiez-la avec votre cours.
        </p>
        <button type="submit" className="btn btn-primary px-6 py-3 text-base" disabled={!canSubmit}>
          {loading ? "L'assistant réfléchit…" : "Poser la question"} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
export default QuestionForm;
