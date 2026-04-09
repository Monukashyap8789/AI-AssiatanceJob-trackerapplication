import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  USE_IN_MEMORY_DB: z.coerce.boolean().default(true),
  MONGODB_URI: z.string().optional(),
  JWT_SECRET: z.string().min(32).optional(),
  OPENAI_API_KEY: z.string().optional(),
  CLIENT_URL: z.string().url().default("http://localhost:5173")
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues.map((issue) => issue.message).join(", ");
  throw new Error(`Invalid environment variables: ${issues}`);
}

const defaults = {
  JWT_SECRET: "dev-only-change-me-abcdefghijklmnopqrstuvwxyz",
  OPENAI_API_KEY: ""
};

if (parsed.data.NODE_ENV === "production") {
  if (!parsed.data.MONGODB_URI) {
    throw new Error("MONGODB_URI is required in production");
  }
  if (!parsed.data.JWT_SECRET || parsed.data.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET with 32+ characters is required in production");
  }
  if (!parsed.data.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is required in production");
  }
}

export const env = {
  ...parsed.data,
  JWT_SECRET: parsed.data.JWT_SECRET || defaults.JWT_SECRET,
  OPENAI_API_KEY: parsed.data.OPENAI_API_KEY || defaults.OPENAI_API_KEY,
  MONGODB_URI: parsed.data.MONGODB_URI
};
