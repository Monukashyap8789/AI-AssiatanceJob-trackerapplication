import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import applicationRoutes from "./routes/applicationRoutes";
import aiRoutes from "./routes/aiRoutes";
import { errorHandler } from "./middleware/errorHandler";
import { env } from "./config/env";
import { requireDb } from "./middleware/requireDb";
import { dbReady } from "./config/db";

export const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, dbReady });
});

app.use("/api/auth", requireDb, authRoutes);
app.use("/api/applications", requireDb, applicationRoutes);
app.use("/api/ai", requireDb, aiRoutes);

app.use(errorHandler);
