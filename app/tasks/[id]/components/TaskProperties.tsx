"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import Button from "../../../../components/design-system/Button";
import Card from "../../../../components/design-system/Card";

import { useDashboard } from "../../../context/DashboardContext";

interface Task {
  status: string;
  assignee: string;
  dueDate: string;
  priority: string;
  project: string;
  dependencies: string;
  estimate: string;
}

interface TaskPropertiesProps {
  task: Task;
  taskId?: string;
}

const properties = [
  {
    key: "status",
    label: "Status",
  },
  {
    key: "assignee",
    label: "Assignee",
  },
  {
    key: "dueDate",
    label: "Due date",
  },
  {
    key: "priority",
    label: "Priority",
  },
  {
    key: "project",
    label: "Project",
  },
  {
    key: "dependencies",
    label: "Dependencies",
  },
  {
    key: "estimate",
    label: "Estimate",
  },
] as const;

export default function TaskProperties({
  task,
  taskId,
}: TaskPropertiesProps) {
  const { getTask, completeTask } = useDashboard();

  const dashboardTask = taskId
    ? getTask(taskId)
    : undefined;

  const status =
    dashboardTask?.status ?? task.status;

  const [loading, setLoading] = useState(false);

  const handleComplete = () => {
    if (!taskId || status === "Completed") {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      completeTask(taskId);
      setLoading(false);
    }, 800);
  };

  return (
    <Card>
      <div className="p-5">
        <h2 className="text-base font-semibold text-(--text-primary)">
          Task properties
        </h2>

        <div className="mt-4">
          {properties.map((property) => (
            <div
              key={property.key}
              className="border-b border-(--border) py-3 last:border-b-0"
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-(--text-muted)">
                {property.label}
              </p>

              <p
                className={`mt-1 text-sm font-bold ${
                  property.key === "status" &&
                  status === "Completed"
                    ? "text-(--success)"
                    : "text-(--text-primary)"
                }`}
              >
                {property.key === "status"
                  ? status
                  : task[property.key]}
              </p>
            </div>
          ))}
        </div>

        <Button
          type="button"
          className="mt-5 w-full hover:bg-[--primary-hover]"
          disabled={
            loading ||
            status === "Completed" ||
            !taskId
          }
          onClick={handleComplete}
        >
          {loading ? (
            <>
              <Loader2
                size={15}
                className="animate-spin"
              />
              Completing...
            </>
          ) : status === "Completed" ? (
            "Completed"
          ) : (
            "Mark complete"
          )}
        </Button>
      </div>
    </Card>
  );
}