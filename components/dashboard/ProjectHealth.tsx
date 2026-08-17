import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "../design-system/Button";
import Card from "../design-system/Card";

const projects = [
  {
    id: "website-project",
    name: "Website project",
    progress: 82,
    status: "On track",
    statusClass: "text-(--success)",
    team: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
    ],
  },
  {
    id: "mobile-application",
    name: "Mobile application",
    progress: 64,
    status: "At risk",
    statusClass: "text-(--warning)",
    team: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=80&q=80",
    ],
  },
  {
    id: "brand-campaign",
    name: "Brand campaign",
    progress: 88,
    status: "On track",
    statusClass: "text-(--success)",
    team: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80",
    ],
  },
  {
    id: "research-initiative",
    name: "Research initiative",
    progress: 28,
    status: "Blocked",
    statusClass: "text-(--danger)",
    team: [
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=80&q=80",
    ],
  },
];

export default function ProjectHealth() {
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
            {projects.map((project) => (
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
                        width: `${project.progress}%`,
                      }}
                    />
                  </div>

                  <span className="w-8 shrink-0 text-right text-xs font-medium text-(--text-secondary)">
                    {project.progress}%
                  </span>
                </div>

                {/* Health */}
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      project.status === "On track"
                        ? "bg-(--success)"
                        : project.status === "At risk"
                          ? "bg-(--warning)"
                          : "bg-(--danger)"
                    }`}
                  />

                  <span
                    className={`text-xs font-medium ${project.statusClass}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Team */}
                <div className="flex items-center">
                  {project.team.map((member, index) => (
                    <img
                      key={member}
                      src={member}
                      alt="Team member"
                      className={`h-7 w-7 rounded-full border-2 border-(--surface) object-cover ${
                        index > 0 ? "-ml-2" : ""
                      }`}
                    />
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}