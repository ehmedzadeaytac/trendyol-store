import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-7xl font-bold text-orange-500">404</h1>
      <p className="text-xl font-semibold">Page Not Found</p>
      <p className="text-gray-500">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
      >
        Go Home
      </Link>
    </div>
  );
}
