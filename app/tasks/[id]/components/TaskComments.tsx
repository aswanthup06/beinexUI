export default function TaskComments() {
  return (
    <section className="mt-5">
      <h3 className="text-sm font-semibold text-(--text-primary)">
        Comments and activity
      </h3>

      {/* Existing comment */}
      <div className="mt-2 border border-(--border) bg-(--surface-soft) p-3">
        <p className="text-sm font-semibold text-(--text-primary)">
          Team member - 35 minutes ago
        </p>

        <p className="mt-1 text-xs text-(--text-secondary)">
          Example discussion related to dependency or open question.
        </p>
      </div>

      {/* New comment */}
<textarea
  placeholder="Write a comment..."
  rows={3}
  className="
    mt-2
    h-24
    w-full
    resize-none
    rounded-sm
    border-2
    border-(--border)
    bg-(--surface)
    px-3
    py-2
    text-sm
    font-medium
    leading-5
    text-(--text-primary)
    outline-none
    ring-0
    transition-all
    duration-150
    placeholder:text-(--text-disabled)
    hover:border-(--secondary-900)/40
    focus:border-(--secondary-900)
    focus:ring-0
    focus:outline-none
    focus-visible:outline-none
    focus-visible:ring-0
  "
/>

    </section>
  );
}