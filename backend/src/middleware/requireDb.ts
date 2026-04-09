import { NextFunction, Request, Response } from "express";
import { dbReady } from "../config/db";

export function requireDb(_req: Request, res: Response, next: NextFunction): void {
  if (!dbReady) {
    res.status(503).json({
      message: "Database is not connected. Configure MONGODB_URI and start MongoDB to use this feature."
    });
    return;
  }
  next();
}
