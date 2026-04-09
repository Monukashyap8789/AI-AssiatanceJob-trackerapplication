import { Request, Response } from "express";
import mongoose from "mongoose";
import { Application } from "../models/Application";
import { AppError } from "../utils/AppError";

export async function listApplications(req: Request, res: Response): Promise<void> {
  const applications = await Application.find({ userId: req.user?.id }).sort({ dateApplied: -1, createdAt: -1 });
  res.json({ data: applications });
}

export async function createApplication(req: Request, res: Response): Promise<void> {
  const application = await Application.create({
    ...req.body,
    userId: req.user?.id
  });

  res.status(201).json({ data: application });
}

export async function updateApplication(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id);

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid application id", 400);
  }

  const updated = await Application.findOneAndUpdate(
    { _id: id, userId: req.user?.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new AppError("Application not found", 404);
  }

  res.json({ data: updated });
}

export async function updateApplicationStatus(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id);

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid application id", 400);
  }

  const updated = await Application.findOneAndUpdate(
    { _id: id, userId: req.user?.id },
    { status: req.body.status },
    { new: true }
  );

  if (!updated) {
    throw new AppError("Application not found", 404);
  }

  res.json({ data: updated });
}

export async function deleteApplication(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id);

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid application id", 400);
  }

  const deleted = await Application.findOneAndDelete({ _id: id, userId: req.user?.id });

  if (!deleted) {
    throw new AppError("Application not found", 404);
  }

  res.status(204).send();
}
