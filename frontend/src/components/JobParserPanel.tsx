import { useState } from "react";
import { parseJobDescription } from "../api/aiApi";
import { ParseJobDescriptionResponse } from "../types";

interface JobParserPanelProps {
  onParsed: (parsed: ParseJobDescriptionResponse) => void;
}

export function JobParserPanel({ onParsed }: JobParserPanelProps) {
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleParse() {
    setError(null);
    setIsLoading(true);
    try {
      const result = await parseJobDescription(description);
      onParsed(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to parse";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
      <h3 className="text-base font-semibold">AI Job Description Parser</h3>
      <textarea
        rows={7}
        placeholder="Paste job description here"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="mt-3 w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
      />
      {error && <p className="mt-2 text-sm text-[var(--danger)]">{error}</p>}
      <button
        disabled={isLoading || description.trim().length < 40}
        onClick={handleParse}
        className="mt-3 rounded-xl bg-[var(--brand)] px-3 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isLoading ? "Parsing..." : "Extract structured fields"}
      </button>
    </section>
  );
}
