export default function NotFound() {
  return (
    <main className="flex h-full items-center justify-center bg-(--background) px-6">
      <div className="w-full max-w-md text-center">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-(--secondary-900)">
          Page not found
        </p>

        <h1 className="mt-3 text-7xl  tracking-tight text-(--primary-900)">
          404
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-(--text-secondary)">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <a
          href="/"
          className="
            mt-7
            inline-flex
            items-center
            justify-center
            rounded-(--radius-sm)
            bg-(--primary-900)
            px-5
            py-2.5
            text-sm
            text-white
            transition-colors
            hover:bg-(--primary-hover)
          "
        >
          Back to Dashboard
        </a>
      </div>
    </main>
  );
}