import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import Button from "../../../../components/design-system/Button";

interface Task {
  id: string;
  project: string;
  status: string;
  title: string;
}

interface TaskHeaderProps {
  task: Task;
}

export default function TaskHeader({
  task,
}: TaskHeaderProps) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-(--text-muted)">
          <Link
            href="/"
            className="transition-colors hover:text-(--text-primary)"
          >
            {task.project}
          </Link>

          <span>/</span>

          <span>{task.status}</span>

          <span>/</span>

          <span>{task.id}</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-(--text-primary)">
          Task Detail
        </h1>
      </div>

      <Button variant="secondary" type="button">
        <MoreHorizontal size={16} />
        More actions
      </Button>
    </div>
  );
}