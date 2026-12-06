// src/services/aiService.ts
// Adjust API_URL and MODEL to your provider (this shape is OpenAI-compatible).
const API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "openai/gpt-oss-120b"; // must be listed at https://console.groq.com/docs/models

interface ChatResponse {
  choices: { message: { content: string } }[];
}

export async function askAssistant(question: string): Promise<string> {
  const key = import.meta.env.VITE_AI_API_KEY;
  if (!key) throw new Error("Clé API manquante (VITE_AI_API_KEY dans .env.local).");

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: "Tu es un assistant d'étude. Réponds en texte brut, sans markdown." },
        { role: "user", content: question },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Erreur du service IA (${res.status}).`);
  const json: ChatResponse = await res.json();
  const answer = json.choices[0]?.message.content;
  if (!answer) throw new Error("L'assistant n'a renvoyé aucune réponse.");
  return answer;
}