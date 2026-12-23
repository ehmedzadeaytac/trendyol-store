import Link from "next/link";

const links = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "Tasks", href: "/tasks" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-orange-500">
          🛍️ Trendyol
        </Link>

        <div className="flex flex-wrap gap-5 text-sm font-medium text-gray-700">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-orange-500"
            >
              {link.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search products..."
            className="hidden rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-300 md:block"
          />
          <span className="text-xl">👤</span>
        </div>
      </div>
    </nav>
  );
}
