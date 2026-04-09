import dayjs from "dayjs";
import { FormEvent, useMemo, useState } from "react";
import { Application, ApplicationStatus, statuses } from "../types";

export interface ApplicationFormValues {
  company: string;
  role: string;
  jdLink: string;
  notes: string;
  dateApplied: string;
  status: ApplicationStatus;
  salaryRange: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  seniority: string;
  location: string;
}

interface ApplicationFormProps {
  onSubmit: (values: ApplicationFormValues) => Promise<void>;
  initialValues?: Partial<Application>;
  submitLabel: string;
  isSaving: boolean;
}

const defaultValues: ApplicationFormValues = {
  company: "",
  role: "",
  jdLink: "",
  notes: "",
  dateApplied: dayjs().format("YYYY-MM-DD"),
  status: "Applied",
  salaryRange: "",
  requiredSkills: [],
  niceToHaveSkills: [],
  seniority: "",
  location: ""
};

function toCommaText(value?: string[]) {
  return value && value.length ? value.join(", ") : "";
}

function commaToList(input: string): string[] {
  return input
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ApplicationForm({ onSubmit, initialValues, submitLabel, isSaving }: ApplicationFormProps) {
  const [form, setForm] = useState<ApplicationFormValues>(() => ({
    ...defaultValues,
    ...initialValues,
    dateApplied: initialValues?.dateApplied
      ? dayjs(initialValues.dateApplied).format("YYYY-MM-DD")
      : defaultValues.dateApplied,
    requiredSkills: initialValues?.requiredSkills ?? [],
    niceToHaveSkills: initialValues?.niceToHaveSkills ?? []
  }));

  const [requiredSkillsText, setRequiredSkillsText] = useState(toCommaText(form.requiredSkills));
  const [niceSkillsText, setNiceSkillsText] = useState(toCommaText(form.niceToHaveSkills));

  const canSubmit = useMemo(() => form.company.trim() && form.role.trim(), [form.company, form.role]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSubmit({
      ...form,
      requiredSkills: commaToList(requiredSkillsText),
      niceToHaveSkills: commaToList(niceSkillsText)
    });
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <input
          required
          placeholder="Company"
          value={form.company}
          onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        />
        <input
          required
          placeholder="Role"
          value={form.role}
          onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <input
          type="url"
          placeholder="Job description link"
          value={form.jdLink}
          onChange={(event) => setForm((prev) => ({ ...prev, jdLink: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        />
        <input
          type="date"
          value={form.dateApplied}
          onChange={(event) => setForm((prev) => ({ ...prev, dateApplied: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <select
          value={form.status}
          onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value as ApplicationStatus }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <input
          placeholder="Salary range (optional)"
          value={form.salaryRange}
          onChange={(event) => setForm((prev) => ({ ...prev, salaryRange: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 md:col-span-2"
        />
      </div>

      <input
        placeholder="Required skills (comma-separated)"
        value={requiredSkillsText}
        onChange={(event) => setRequiredSkillsText(event.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
      />
      <input
        placeholder="Nice-to-have skills (comma-separated)"
        value={niceSkillsText}
        onChange={(event) => setNiceSkillsText(event.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
      />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <input
          placeholder="Seniority"
          value={form.seniority}
          onChange={(event) => setForm((prev) => ({ ...prev, seniority: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
          className="rounded-xl border border-[var(--border)] bg-white px-3 py-2"
        />
      </div>

      <textarea
        placeholder="Notes"
        rows={4}
        value={form.notes}
        onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
      />

      <button
        disabled={isSaving || !canSubmit}
        className="rounded-xl bg-[var(--brand)] px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {isSaving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
