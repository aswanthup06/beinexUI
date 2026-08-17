export default function TaskComments() {
  return (
    <section className="mt-5">
      <h3 className="text-sm font-semibold text-(--text-primary)">
        Comments and activity
      </h3>

      {/* Existing comment */}
      <div className="mt-2 border border-(--border) bg-(--surface-soft) p-3">
        <p className="text-[10px] font-semibold text-(--text-primary)">
          Team member - 35 minutes ago
        </p>

        <p className="mt-1 text-xs text-(--text-secondary)">
          Example discussion related to dependency or open question.
        </p>
      </div>

      {/* New comment */}
      <textarea
        placeholder="Write a comment..."
        rows={2}
        className="
          mt-2
          w-full
          resize-none
          border
          border-(--border)
          bg-(--surface)
          px-3
          py-2
          text-xs
          text-(--text-primary)
          outline-none
          transition-colors
          placeholder:text-(--text-disabled)
          focus:border-(--primary-700)
        "
      />
    </section>
  );
}