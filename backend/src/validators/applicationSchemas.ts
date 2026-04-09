import { z } from "zod";
import { statusValues } from "../models/Application";

const statusSchema = z.enum(statusValues);

export const applicationSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  jdLink: z.string().url().optional().or(z.literal("")),
  notes: z.string().max(3000).optional(),
  dateApplied: z.coerce.date(),
  status: statusSchema,
  salaryRange: z.string().max(100).optional(),
  requiredSkills: z.array(z.string()).optional(),
  niceToHaveSkills: z.array(z.string()).optional(),
  seniority: z.string().max(100).optional(),
  location: z.string().max(120).optional()
});

export const statusUpdateSchema = z.object({
  status: statusSchema
});
