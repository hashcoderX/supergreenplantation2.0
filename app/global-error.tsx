"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
          <p className="max-w-lg text-zinc-700">
            An unexpected error occurred. Please try again.
            {error.digest ? (
              <span className="mt-2 block text-xs text-zinc-500">Reference: {error.digest}</span>
            ) : null}
          </p>
          <button
            className="rounded-lg border border-black/10 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50"
            onClick={reset}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
