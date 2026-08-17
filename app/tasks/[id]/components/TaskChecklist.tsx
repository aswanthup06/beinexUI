const checklist = [
  "First requirement or completion condition",
  "Second requirement or completion condition",
  "Responsive and accessibility review completed",
];

export default function TaskChecklist() {
  return (
    <section>
      <h3 className="text-sm font-semibold text-(--text-primary)">
        Acceptance criteria / Checklist
      </h3>

      <div className="mt-2 divide-y divide-(--border)">
        {checklist.map((item) => (
          <label
            key={item}
            className="flex items-center gap-3 py-2.5 text-xs text-(--text-secondary)"
          >
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-(--border-strong)"
            />

            <span>{item}</span>
          </label>
        ))}
      </div>
    </section>
  );
}