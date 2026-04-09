import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  createApplication,
  deleteApplication,
  listApplications,
  updateApplication,
  updateApplicationStatus
} from "../api/applicationsApi";
import { ApplicationForm, ApplicationFormValues } from "../components/ApplicationForm";
import { ApplicationModal } from "../components/ApplicationModal";
import { JobParserPanel } from "../components/JobParserPanel";
import { KanbanBoard } from "../components/KanbanBoard";
import { ResumeSuggestionsPanel } from "../components/ResumeSuggestionsPanel";
import { useAuth } from "../context/AuthContext";
import { Application, ApplicationStatus, ParseJobDescriptionResponse } from "../types";

export function DashboardPage() {
  const queryClient = useQueryClient();
  const { user, logout } = useAuth();
  const [selected, setSelected] = useState<Application | null>(null);
  const [prefill, setPrefill] = useState<Partial<Application> | null>(null);

  const applicationsQuery = useQuery({
    queryKey: ["applications"],
    queryFn: listApplications
  });

  const createMutation = useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      setPrefill(null);
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: ApplicationFormValues }) =>
      updateApplication(id, {
        ...values,
        dateApplied: new Date(values.dateApplied).toISOString()
      }),
    onSuccess: () => {
      setSelected(null);
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      setSelected(null);
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    }
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ApplicationStatus }) =>
      updateApplicationStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["applications"] });
      const previous = queryClient.getQueryData<Application[]>(["applications"]);

      queryClient.setQueryData<Application[]>(["applications"], (current) =>
        (current || []).map((item) => (item._id === id ? { ...item, status } : item))
      );

      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["applications"], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    }
  });

  const dashboardStats = useMemo(() => {
    const items = applicationsQuery.data || [];
    return {
      total: items.length,
      interviews: items.filter((item) => item.status === "Interview").length,
      offers: items.filter((item) => item.status === "Offer").length,
      rejected: items.filter((item) => item.status === "Rejected").length
    };
  }, [applicationsQuery.data]);

  function handleParsed(data: ParseJobDescriptionResponse) {
    setPrefill({
      company: data.company,
      role: data.role,
      requiredSkills: data.requiredSkills,
      niceToHaveSkills: data.niceToHaveSkills,
      seniority: data.seniority,
      location: data.location,
      status: "Applied"
    });
  }

  return (
    <main className="mx-auto max-w-[1400px] p-4 md:p-6">
      <header className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">AI-Assisted Job Tracker</h1>
            <p className="text-sm text-[var(--muted)]">Signed in as {user?.email}</p>
          </div>
          <button className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm" onClick={logout}>
            Logout
          </button>
        </div>
        <div className="mt-4 grid gap-2 md:grid-cols-4">
          <div className="rounded-xl bg-white p-3 text-sm">Total: {dashboardStats.total}</div>
          <div className="rounded-xl bg-white p-3 text-sm">Interviews: {dashboardStats.interviews}</div>
          <div className="rounded-xl bg-white p-3 text-sm">Offers: {dashboardStats.offers}</div>
          <div className="rounded-xl bg-white p-3 text-sm">Rejected: {dashboardStats.rejected}</div>
        </div>
      </header>

      <section className="mb-4 grid gap-4 lg:grid-cols-2">
        <JobParserPanel onParsed={handleParsed} />
        <ResumeSuggestionsPanel />
      </section>

      <section className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
        <h2 className="mb-3 text-lg font-semibold">Create Application</h2>
        <ApplicationForm
          initialValues={prefill || undefined}
          submitLabel="Create application"
          isSaving={createMutation.isPending}
          onSubmit={async (values) => {
            await createMutation.mutateAsync({
              ...values,
              dateApplied: new Date(values.dateApplied).toISOString()
            });
          }}
        />
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
        <h2 className="mb-3 text-lg font-semibold">Kanban Board</h2>
        {applicationsQuery.isPending ? <p className="text-sm">Loading applications...</p> : null}
        {applicationsQuery.isError ? (
          <p className="text-sm text-[var(--danger)]">Failed to load applications.</p>
        ) : null}
        {!applicationsQuery.isPending && (applicationsQuery.data || []).length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No applications yet. Create one above.</p>
        ) : null}
        <KanbanBoard
          applications={applicationsQuery.data || []}
          onStatusChange={(id, status) => statusMutation.mutate({ id, status })}
          onCardClick={setSelected}
        />
      </section>

      <ApplicationModal
        application={selected}
        onClose={() => setSelected(null)}
        isSaving={updateMutation.isPending}
        isDeleting={deleteMutation.isPending}
        onSave={async (values) => {
          if (!selected) {
            return;
          }
          await updateMutation.mutateAsync({ id: selected._id, values });
        }}
        onDelete={async () => {
          if (!selected) {
            return;
          }
          await deleteMutation.mutateAsync(selected._id);
        }}
      />
    </main>
  );
}
