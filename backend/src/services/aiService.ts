import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

function getOpenAIClient() {
  if (!env.OPENAI_API_KEY) {
    throw new AppError("OPENAI_API_KEY is not configured. Add it to backend .env to use AI features.", 503);
  }
  return new OpenAI({ apiKey: env.OPENAI_API_KEY });
}

const parsedJobSchema = z.object({
  company: z.string().default(""),
  role: z.string().default(""),
  requiredSkills: z.array(z.string()).default([]),
  niceToHaveSkills: z.array(z.string()).default([]),
  seniority: z.string().default(""),
  location: z.string().default("")
});

const resumeSuggestionsSchema = z.object({
  bullets: z.array(z.string()).min(3).max(5)
});

export async function parseJobDescription(description: string) {
  const openai = getOpenAIClient();
  const completion = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: [
      {
        role: "system",
        content:
          "Extract hiring data from the provided job description. Return strict JSON with keys: company, role, requiredSkills, niceToHaveSkills, seniority, location."
      },
      {
        role: "user",
        content: description
      }
    ]
  });

  const parsed = JSON.parse(completion.output_text || "{}");
  return parsedJobSchema.parse(parsed);
}

export async function generateResumeSuggestions(input: {
  description: string;
  role?: string;
  company?: string;
  candidateHighlights?: string[];
}) {
  const openai = getOpenAIClient();
  const completion = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: [
      {
        role: "system",
        content:
          "Generate 3 to 5 specific resume bullet points tailored to the target role. Mention concrete technologies, outcomes, and impact. Return strict JSON with key bullets as an array of strings."
      },
      {
        role: "user",
        content: JSON.stringify(input)
      }
    ]
  });

  const parsed = JSON.parse(completion.output_text || "{}");
  return resumeSuggestionsSchema.parse(parsed).bullets;
}
