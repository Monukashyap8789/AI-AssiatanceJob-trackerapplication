import { api } from "./client";
import { ParseJobDescriptionResponse } from "../types";

export async function parseJobDescription(description: string): Promise<ParseJobDescriptionResponse> {
  const response = await api.post<{ data: ParseJobDescriptionResponse }>("/ai/parse-job-description", {
    description
  });
  return response.data.data;
}

export async function generateResumeSuggestions(payload: {
  description: string;
  role?: string;
  company?: string;
  candidateHighlights?: string[];
}): Promise<string[]> {
  const response = await api.post<{ data: string[] }>("/ai/resume-suggestions", payload);
  return response.data.data;
}
