import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Users,
} from "lucide-react";

interface Stat {
  label: string;
  value: string;
  description: string;
  trend?: string;
  icon: LucideIcon;
}

interface Activity {
  title: string;
  time: string;
  project: string;
}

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


export const activities: Activity[] = [
  {
    title: "Task completed",
    time: "12 minutes ago",
    project: "Website project",
  },
  {
    title: "User mentioned in comment",
    time: "38 minutes ago",
    project: "Mobile application",
  },
  {
    title: "Due date changed",
    time: "1 hour ago",
    project: "Brand campaign",
  },
];