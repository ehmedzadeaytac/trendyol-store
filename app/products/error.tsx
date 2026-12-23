"use client";

import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProductsError({ error, reset }: ErrorProps) {
  return (
    <div className="rounded-2xl border border-red-200 bg-white p-10 text-center">
      <p className="text-5xl">⚠️</p>
      <h1 className="mt-4 text-3xl font-bold text-red-500">Something went wrong!</h1>
      <p className="my-4 text-gray-500">We could not load the requested content.</p>

      {error.digest && (
        <p className="mb-4 text-xs text-gray-400">Reference: {error.digest}</p>
      )}

      <div className="flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
        >
          Try Again
        </button>
        <Link href="/" className="rounded-lg border border-gray-300 px-5 py-3 hover:bg-gray-50">
          Go Home
        </Link>
      </div>
    </div>
  );
}
