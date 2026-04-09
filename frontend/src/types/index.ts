export const statuses = ["Applied", "Phone Screen", "Interview", "Offer", "Rejected"] as const;

export type ApplicationStatus = (typeof statuses)[number];

export interface User {
  id: string;
  email: string;
}

export interface Application {
  _id: string;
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

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ParseJobDescriptionResponse {
  company: string;
  role: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  seniority: string;
  location: string;
}
