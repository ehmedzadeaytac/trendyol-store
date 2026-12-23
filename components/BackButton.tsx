"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm transition hover:border-orange-500 hover:text-orange-500"
    >
      ← Go Back
    </button>
  );
}
