import Card from "../../../components/design-system/Card";
import TaskHeader from "./components/TaskHeader";
import TaskContent from "./components/TaskContent";
import TaskProperties from "./components/TaskProperties";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TaskPage({
  params,
}: PageProps) {
  const { id } = await params;

  const task = {
    id: "TASK-142",
    project:
      id === "website-project"
        ? "Website project"
        : "Website project",
    status: "In progress",
    title: "Build modular content blocks",
    description:
      "Task description explaining the expected outcome, relevant context and important requirements. The candidate may reorganize this information.",
    assignee: "Team member",
    dueDate: "16 August",
    priority: "High",
    dependencies: "2 tasks",
    estimate: "3 days",
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-7xl p-5 lg:p-8">
        <TaskHeader task={task} />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Card>
            <TaskContent task={task} />
          </Card>

          <TaskProperties task={task} />
        </div>
      </div>
    </div>
  );
}