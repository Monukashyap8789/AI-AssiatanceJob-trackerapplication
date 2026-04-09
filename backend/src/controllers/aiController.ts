import { Request, Response } from "express";
import { generateResumeSuggestions, parseJobDescription } from "../services/aiService";

export async function parseDescription(req: Request, res: Response): Promise<void> {
  const data = await parseJobDescription(req.body.description);
  res.json({ data });
}

export async function suggestions(req: Request, res: Response): Promise<void> {
  const bullets = await generateResumeSuggestions(req.body);
  res.json({ data: bullets });
}
