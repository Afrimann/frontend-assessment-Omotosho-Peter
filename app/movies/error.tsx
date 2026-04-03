"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function MoviesError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-3xl py-10 lg:py-14">
      <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-red-800 shadow-sm">
        <h1 className="font-display text-3xl font-semibold">
          Could not load movie details
        </h1>
        <p className="mt-2 text-sm">{error.message || "Unexpected error."}</p>
        <button
          className="mt-6 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow"
          onClick={() => reset()}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
