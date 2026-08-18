"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Button from "../design-system/Button";
import Card from "../design-system/Card";

import { useDashboard } from "../../app/context/DashboardContext";

export default function ProjectHealth() {
  const { projects, getProjectTasks } = useDashboard();

  return (
    <Card className="min-w-0 lg:col-span-2">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-(--border) px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-(--text-primary)">
            Project Health
          </h2>

          <p className="mt-0.5 truncate text-xs text-(--text-muted)">
            Current progress across active projects
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          className="shrink-0"
        >
          View all
          <ArrowUpRight size={15} />
        </Button>
      </div>

      {/* Horizontal scroll only for table */}
      <div className="min-w-0 overflow-x-auto">
        <div className="min-w-[620px] px-5">

          {/* Table Header */}
          <div className="grid grid-cols-[200px_minmax(180px,1fr)_110px_90px] items-center gap-5 border-b border-(--border) py-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-(--text-muted)">
              Project
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-(--text-muted)">
              Progress
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-(--text-muted)">
              Health
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-(--text-muted)">
              Team
            </span>
          </div>

          {/* Project Rows */}
          <div className="divide-y divide-(--border)">
            {projects.map((project) => {
              const projectTasks = getProjectTasks(project.id);

              const allTasksCompleted =
                projectTasks.length > 0 &&
                projectTasks.every(
                  (task) => task.status === "Completed",
                );

              /*
               * Keep the original static project data
               * unless its task has actually been completed.
               */
              const progress = allTasksCompleted
                ? 100
                : project.progress;

              const status = allTasksCompleted
                ? "Completed"
                : project.status;

              const statusClass =
                status === "Completed"
                  ? "text-(--success)"
                  : project.statusClass;

              return (
                <Link
                  key={project.id}
                  href={`/tasks/${project.id}`}
                  className="
                    grid
                    grid-cols-[200px_minmax(180px,1fr)_110px_90px]
                    items-center
                    gap-5
                    py-4
                    transition-colors
                    duration-150
                    hover:bg-(--surface-soft)
                  "
                >
                  {/* Project */}
                  <p className="truncate text-sm font-semibold text-(--text-primary)">
                    {project.name}
                  </p>

                  {/* Progress */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-(--surface-soft)">
                      <div
                        className="h-full rounded-full bg-(--primary-900)"
                        style={{
                          width: `${progress}%`,
                        }}
                      />
                    </div>

                    <span className="w-8 shrink-0 text-right text-xs font-medium text-(--text-secondary)">
                      {progress}%
                    </span>
                  </div>

                  {/* Health */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        status === "On track" ||
                        status === "Completed"
                          ? "bg-(--success)"
                          : status === "At risk"
                            ? "bg-(--warning)"
                            : "bg-(--danger)"
                      }`}
                    />

                    <span
                      className={`text-xs font-medium ${statusClass}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Team */}
                  <div className="flex items-center">
                    {project.team.map(
                      (member, index) => (
                        <img
                          key={member}
                          src={member}
                          alt="Team member"
                          className={`h-7 w-7 rounded-full border-2 border-(--surface) object-cover ${
                            index > 0
                              ? "-ml-2"
                              : ""
                          }`}
                        />
                      ),
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}