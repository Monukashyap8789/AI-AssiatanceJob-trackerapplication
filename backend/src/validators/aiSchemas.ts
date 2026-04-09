import { z } from "zod";

export const parseJobDescriptionSchema = z.object({
  description: z.string().min(40, "Please paste a fuller job description")
});

export const resumeSuggestionsSchema = z.object({
  description: z.string().min(40),
  role: z.string().optional(),
  company: z.string().optional(),
  candidateHighlights: z.array(z.string()).optional()
});
