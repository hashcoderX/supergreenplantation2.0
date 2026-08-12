export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-lg text-zinc-700">
        The resource you requested does not exist or has been moved.
      </p>
    </main>
  );
}
