import { useState } from "react";
import { generateResumeSuggestions } from "../api/aiApi";

export function ResumeSuggestionsPanel() {
  const [description, setDescription] = useState("");
  const [candidateHighlights, setCandidateHighlights] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setError(null);
    setIsLoading(true);
    try {
      const bullets = await generateResumeSuggestions({
        description,
        candidateHighlights: candidateHighlights
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
      });
      setSuggestions(bullets);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate suggestions";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  function copySuggestion(value: string) {
    void navigator.clipboard.writeText(value);
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
      <h3 className="text-base font-semibold">AI Resume Suggestions</h3>
      <textarea
        rows={5}
        placeholder="Paste job description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="mt-3 w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
      />
      <textarea
        rows={3}
        placeholder="Candidate highlights (one per line)"
        value={candidateHighlights}
        onChange={(event) => setCandidateHighlights(event.target.value)}
        className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
      />
      {error && <p className="mt-2 text-sm text-[var(--danger)]">{error}</p>}
      <button
        disabled={isLoading || description.trim().length < 40}
        onClick={handleGenerate}
        className="mt-3 rounded-xl bg-[var(--brand)] px-3 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isLoading ? "Generating..." : "Generate tailored bullets"}
      </button>

      <div className="mt-3 space-y-2">
        {suggestions.map((suggestion) => (
          <div key={suggestion} className="rounded-xl border border-[var(--border)] bg-white p-3">
            <p className="text-sm">{suggestion}</p>
            <button
              onClick={() => copySuggestion(suggestion)}
              className="mt-2 rounded-lg border border-[var(--border)] px-2 py-1 text-xs"
            >
              Copy
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
