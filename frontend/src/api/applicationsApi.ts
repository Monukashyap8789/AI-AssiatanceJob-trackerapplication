import { api } from "./client";
import { Application, ApplicationStatus } from "../types";

export interface ApplicationPayload {
  company: string;
  role: string;
  jdLink: string;
  notes: string;
  dateApplied: string;
  status: ApplicationStatus;
  salaryRange?: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  seniority?: string;
  location?: string;
}

export async function listApplications(): Promise<Application[]> {
  const response = await api.get<{ data: Application[] }>("/applications");
  return response.data.data;
}

export async function createApplication(payload: ApplicationPayload): Promise<Application> {
  const response = await api.post<{ data: Application }>("/applications", payload);
  return response.data.data;
}

export async function updateApplication(id: string, payload: ApplicationPayload): Promise<Application> {
  const response = await api.put<{ data: Application }>(`/applications/${id}`, payload);
  return response.data.data;
}

export async function updateApplicationStatus(id: string, status: ApplicationStatus): Promise<Application> {
  const response = await api.patch<{ data: Application }>(`/applications/${id}/status`, { status });
  return response.data.data;
}

export async function deleteApplication(id: string): Promise<void> {
  await api.delete(`/applications/${id}`);
}
