// src/pages/AssistantPage.tsx
import { useState } from "react";
import { askAssistant } from "../services/aiService";
import QuestionForm from "../components/QuestionForm";
import AnswerBox from "../components/AnswerBox";
import StatusMessage from "../components/StatusMessage";

function AssistantPage() {
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async (question: string) => {
    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const text = await askAssistant(question);
      setAnswer(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion instable : réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[944px] flex-col gap-6 px-4 py-10">
      <header>
        <p className="text-[11px] font-bold tracking-wider text-primary uppercase">Assistant IA</p>
        <h1 className="page-title mt-1">Assistant d'étude &amp; Programmation</h1>
        <p className="mt-2 text-base text-on-surface-variant">
          Posez vos questions de cours et obtenez une explication claire et directe.
        </p>
      </header>

      <QuestionForm onSubmit={handleAsk} loading={loading} />

      {loading && <StatusMessage type="loading" message="L'assistant réfléchit…" />}
      {error && <StatusMessage type="error" message={error} />}
      {answer && <AnswerBox text={answer} />}
    </div>
  );
}
export default AssistantPage;
