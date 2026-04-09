import { DndContext, DragEndEvent, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Application, ApplicationStatus, statuses } from "../types";
import { ApplicationCard } from "./ApplicationCard";

interface KanbanBoardProps {
  applications: Application[];
  onStatusChange: (id: string, status: ApplicationStatus) => void;
  onCardClick: (application: Application) => void;
}

function DraggableCard({
  application,
  onClick
}: {
  application: Application;
  onClick: (application: Application) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: application._id,
    data: { status: application.status }
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <ApplicationCard application={application} onClick={onClick} />
    </div>
  );
}

function Column({
  status,
  items,
  onCardClick
}: {
  status: ApplicationStatus;
  items: Application[];
  onCardClick: (application: Application) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section
      ref={setNodeRef}
      className={`min-h-52 rounded-2xl border p-3 ${isOver ? "border-[var(--brand)] bg-[var(--brand-soft)]" : "border-[var(--border)] bg-[var(--panel)]"}`}
    >
      <header className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">{status}</h3>
        <span className="rounded-full bg-white px-2 py-0.5 text-xs text-[var(--muted)]">{items.length}</span>
      </header>

      <div className="space-y-2">
        {items.length === 0 ? <p className="text-xs text-[var(--muted)]">No items</p> : null}
        {items.map((item) => (
          <DraggableCard key={item._id} application={item} onClick={onCardClick} />
        ))}
      </div>
    </section>
  );
}

export function KanbanBoard({ applications, onStatusChange, onCardClick }: KanbanBoardProps) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  function handleDragEnd(event: DragEndEvent) {
    const destination = event.over?.id as ApplicationStatus | undefined;
    if (!destination) {
      return;
    }

    const sourceApplication = applications.find((item) => item._id === event.active.id);
    if (!sourceApplication || sourceApplication.status === destination) {
      return;
    }

    onStatusChange(sourceApplication._id, destination);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="grid gap-3 xl:grid-cols-5 md:grid-cols-2">
        {statuses.map((status) => (
          <Column
            key={status}
            status={status}
            items={applications.filter((item) => item.status === status)}
            onCardClick={onCardClick}
          />
        ))}
      </div>
    </DndContext>
  );
}
