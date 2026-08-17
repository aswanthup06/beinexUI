import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Users,
} from "lucide-react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import ProjectHealth from "../components/dashboard/ProjectHealth";
import RecentActivity from "../components/dashboard/RecentActivity";

const stats = [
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
    icon: Users,
  },
];

export default function Home() {
  return (
    <div className="h-full min-w-0 overflow-y-auto">
      <main className="min-h-full min-w-0 px-5 py-6 lg:px-8 lg:py-8">
        <DashboardHeader />

        {/* Stats */}
        <section className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              description={stat.description}
              trend={stat.trend}
              icon={stat.icon}
            />
          ))}
        </section>

        {/* Dashboard content */}
        <section className="mt-6 grid min-w-0 gap-4 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <ProjectHealth />
          </div>

          <div className="min-w-0">
            <RecentActivity />
          </div>
        </section>
      </main>
    </div>
  );
}