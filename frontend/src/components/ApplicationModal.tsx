import dayjs from "dayjs";
import { Application } from "../types";
import { ApplicationForm, ApplicationFormValues } from "./ApplicationForm";

interface ApplicationModalProps {
  application: Application | null;
  onClose: () => void;
  onSave: (values: ApplicationFormValues) => Promise<void>;
  onDelete: () => Promise<void>;
  isSaving: boolean;
  isDeleting: boolean;
}

export function ApplicationModal({
  application,
  onClose,
  onSave,
  onDelete,
  isSaving,
  isDeleting
}: ApplicationModalProps) {
  if (!application) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/35 p-3">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[var(--panel)] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">{application.company}</h2>
            <p className="text-sm text-[var(--muted)]">
              {application.role} • {dayjs(application.dateApplied).format("MMM D, YYYY")}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg border border-[var(--border)] px-3 py-1 text-sm">
            Close
          </button>
        </div>

        <ApplicationForm
          initialValues={application}
          onSubmit={onSave}
          submitLabel="Save changes"
          isSaving={isSaving}
        />

        <button
          disabled={isDeleting}
          onClick={onDelete}
          className="mt-4 rounded-xl bg-[var(--danger)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {isDeleting ? "Deleting..." : "Delete application"}
        </button>
      </div>
    </div>
  );
}
