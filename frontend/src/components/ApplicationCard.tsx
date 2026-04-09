import dayjs from "dayjs";
import { Application } from "../types";

interface ApplicationCardProps {
  application: Application;
  onClick: (application: Application) => void;
}

export function ApplicationCard({ application, onClick }: ApplicationCardProps) {
  return (
    <button
      onClick={() => onClick(application)}
      className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 text-left shadow-sm transition hover:-translate-y-0.5"
    >
      <p className="text-sm font-semibold text-[var(--text)]">{application.company}</p>
      <p className="text-sm text-[var(--muted)]">{application.role}</p>
      <p className="mt-2 text-xs text-[var(--muted)]">
        Applied: {dayjs(application.dateApplied).format("MMM D, YYYY")}
      </p>
    </button>
  );
}
