import type { LucideIcon } from "lucide-react";

import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Users,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface Stat {
  label: string;
  value: string;
  description: string;
  trend?: string;
  icon: LucideIcon;
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  project: string;
}

export interface Project {
  id: string;
  name: string;
  progress: number;
  status: "On track" | "At risk" | "Blocked" | "Completed";
  statusClass: string;
  team: string[];
}

export interface Task {
  id: string;
  projectId: string;
  project: string;
  status: "In progress" | "Completed";
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  priority: string;
  dependencies: string;
  estimate: string;
}

/* -------------------------------------------------------------------------- */
/* Dashboard stats                                                            */
/* -------------------------------------------------------------------------- */

export const stats: Stat[] = [
  {
    label: "Active projects",
    value: "8",
    description: "2 more than last month",
    trend: "+2",
    icon: ArrowUpRight,
  },
  {
    label: "Tasks completed",
    value: "64%",
    description: "Across all active projects",
    trend: "+8%",
    icon: CheckCircle2,
  },
  {
    label: "At-risk work",
    value: "5",
    description: "Requires attention",
    icon: AlertTriangle,
  },
  {
    label: "Team capacity",
    value: "82%",
    description: "Current team utilization",
    trend: "+5%",
    icon: Users,
  },
];

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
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

/* -------------------------------------------------------------------------- */
/* Tasks                                                                      */
/* -------------------------------------------------------------------------- */

export const tasks: Task[] = [
  {
    id: "TASK-142",
    projectId: "website-project",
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
  },

  {
    id: "TASK-201",
    projectId: "mobile-application",
    project: "Mobile application",
    status: "In progress",
    title: "Complete mobile interface",
    description:
      "Implement the remaining interface work and make sure the application is responsive across supported screen sizes.",
    assignee: "Team member",
    dueDate: "20 August",
    priority: "High",
    dependencies: "1 task",
    estimate: "4 days",
  },

  {
    id: "TASK-301",
    projectId: "brand-campaign",
    project: "Brand campaign",
    status: "In progress",
    title: "Prepare campaign assets",
    description:
      "Prepare and organize the required campaign assets for the upcoming launch and review.",
    assignee: "Team member",
    dueDate: "22 August",
    priority: "Medium",
    dependencies: "2 tasks",
    estimate: "3 days",
  },

  {
    id: "TASK-401",
    projectId: "research-initiative",
    project: "Research initiative",
    status: "In progress",
    title: "Complete research review",
    description:
      "Review the current research findings and document the remaining requirements and open questions.",
    assignee: "Team member",
    dueDate: "25 August",
    priority: "High",
    dependencies: "3 tasks",
    estimate: "5 days",
  },
];

/* -------------------------------------------------------------------------- */
/* Recent activity                                                            */
/* -------------------------------------------------------------------------- */

export const activities: Activity[] = [
  {
    id: "activity-1",
    title: "Task completed",
    time: "12 minutes ago",
    project: "Website project",
  },
  {
    id: "activity-2",
    title: "User mentioned in comment",
    time: "38 minutes ago",
    project: "Mobile application",
  },
  {
    id: "activity-3",
    title: "Due date changed",
    time: "1 hour ago",
    project: "Brand campaign",
  },
];