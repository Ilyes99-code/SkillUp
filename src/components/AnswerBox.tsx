// src/components/AnswerBox.tsx
import { useEffect, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface AnswerBoxProps {
  text: string;
}

function AnswerBox({ text }: AnswerBoxProps) {
  const [copied, setCopied] = useState(false);

  // Hide the "Copié" message after 1.5 s; the cleanup clears the timer if the box disappears first
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // clipboard blocked by the browser: the user can still select the text
    }
  };

  return (
    <section className="card flex flex-col gap-4 p-6">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container text-primary">
            <Terminal size={18} aria-hidden="true" />
          </span>
          <h2 className="text-lg font-bold">Synthèse générée</h2>
        </div>
        <button type="button" className="btn btn-ghost bg-surface-low px-3 text-[13px] text-on-surface" onClick={handleCopy}>
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? "Copié" : "Copier le texte"}
        </button>
      </header>
      <pre className="m-0 rounded-lg bg-surface-low p-6 font-mono text-[13px] leading-relaxed break-words whitespace-pre-wrap shadow-inner">
        {text}
      </pre>
    </section>
  );
}
export default AnswerBox;
