"use client";

import { use } from "react";

import Card from "../../../components/design-system/Card";
import TaskHeader from "./components/TaskHeader";
import TaskContent from "./components/TaskContent";
import TaskProperties from "./components/TaskProperties";

import { useDashboard } from "../../context/DashboardContext";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const fallbackTask = {
  id: "TASK-142",
  project: "Website project",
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

export default function TaskPage({
  params,
}: PageProps) {
  const { id } = use(params);

  const {
    getProject,
    getProjectTasks,
  } = useDashboard();

  const project = getProject(id);

  const projectTasks = project
    ? getProjectTasks(project.id)
    : [];

  /*
   * Use the sample-data task when available.
   * Otherwise keep the original static task.
   */
  const dataTask = projectTasks[0];

  const task = dataTask
    ? {
        id: dataTask.id,
        project: dataTask.project,
        status: dataTask.status,
        title: dataTask.title,
        description: dataTask.description,
        assignee: dataTask.assignee,
        dueDate: dataTask.dueDate,
        priority: dataTask.priority,
        dependencies: dataTask.dependencies,
        estimate: dataTask.estimate,
      }
    : fallbackTask;

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-7xl p-5 lg:p-8">
        <TaskHeader task={task} />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Card>
            <TaskContent task={task} />
          </Card>

          <TaskProperties
            task={task}
            taskId={dataTask?.id}
          />
        </div>
      </div>
    </div>
  );
}