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
    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-(--text-muted)">
          <Link
            href="/"
            className="truncate transition-colors hover:text-(--text-primary)"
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

      <Button
        variant="primary"
        type="button"
        className="w-full shrink-0 sm:w-auto"
      >
        <MoreHorizontal size={16} />
        More actions
      </Button>
    </div>
  );
}