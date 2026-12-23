import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-orange-500">
          🛍️ Trendyol
        </Link>

        <NavLinks />

        <div className="flex items-center gap-4">
          <form action="/products" method="GET" className="hidden md:block">
            <input
              type="text"
              name="search"
              placeholder="Search products..."
              className="rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-300"
            />
          </form>
          <span className="text-xl">👤</span>
        </div>
      </div>
    </nav>
  );
}
