const activities = [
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

export default function RecentActivity() {
  return (
    <section className="min-w-0 overflow-hidden rounded-(--radius-lg) border border-(--border) bg-(--surface)">
      {/* Header */}
      <div className="border-b border-(--border) px-4 py-3">
        <h2 className="text-base font-semibold text-(--text-primary)">
          Recent activity
        </h2>
      </div>

      {/* Activities */}
      <div className="px-4">
        {activities.map((activity) => (
          <div
            key={`${activity.title}-${activity.time}`}
            className="border-b border-(--border) py-3"
          >
            <p className="text-sm font-semibold text-(--text-primary)">
              {activity.title}
            </p>

            <p className="mt-0.5 text-xs text-(--text-muted)">
              {activity.time} - {activity.project}
            </p>
          </div>
        ))}

        {/* Attention */}
        <div className="my-3 border border-dashed border-(--text-muted) bg-(--surface-soft) px-3 py-2.5">
          <p className="text-sm font-semibold text-(--text-primary)">
            Attention needed
          </p>

          <p className="mt-0.5 text-xs text-(--text-secondary)">
            Three delivery risks require review.
          </p>
        </div>
      </div>
    </section>
  );
}