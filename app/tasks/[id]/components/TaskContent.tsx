import TaskChecklist from "./TaskChecklist";
import TaskComments from "./TaskComments";

interface Task {
  title: string;
  description: string;
}

interface TaskContentProps {
  task: Task;
}

export default function TaskContent({
  task,
}: TaskContentProps) {
  return (
    <div className="p-5 lg:p-6">
      {/* Task Type */}
      <div className="mb-2 inline-flex border border-(--border) bg-(--surface-soft) px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-(--text-muted)">
        Task type
      </div>

      {/* Task Title */}
      <h2 className="text-xl font-bold text-(--text-primary)">
        {task.title}
      </h2>

      {/* Description */}
      <p className="mt-2 max-w-3xl text-sm leading-6 text-(--text-secondary)">
        {task.description}
      </p>

      <div className="my-5 border-t border-(--border)" />

      <TaskChecklist />

      <TaskComments />
    </div>
  );
}