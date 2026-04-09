import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User";
import { env } from "../config/env";

function signToken(payload: { userId: string; email: string }): string {
  return jwt.sign({ email: payload.email }, env.JWT_SECRET, {
    subject: payload.userId,
    expiresIn: "7d"
  });
}

export async function register(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(409).json({ message: "Email already registered" });
    return;
  }

  const user = await User.create({ email, password });
  const token = signToken({ userId: user._id.toString(), email: user.email });

  res.status(201).json({
    token,
    user: { id: user._id, email: user.email }
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const isValid = await user.comparePassword(password);
  if (!isValid) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const token = signToken({ userId: user._id.toString(), email: user.email });

  res.json({
    token,
    user: { id: user._id, email: user.email }
  });
}

export async function me(req: Request, res: Response): Promise<void> {
  res.json({ user: req.user });
}
