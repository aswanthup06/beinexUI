import { Plus } from "lucide-react";
import Button from "../design-system/Button";

export default function DashboardHeader() {
  return (
    <section className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      {/* Left */}
      <div className="pl-1">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--text-muted)">
          Workspace Overview
        </p>

        <h1 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.025em] text-(--text-primary) lg:text-3xl">
          Project Dashboard
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-(--text-secondary)">
          Summary of project progress, risk and recent work
        </p>
      </div>

      {/* Right */}
      <Button
        type="button"
        className="shrink-0 self-start lg:self-auto"
      >
        <Plus
          size={17}
          strokeWidth={2}
        />
        New Project
      </Button>
    </section>
  );
}