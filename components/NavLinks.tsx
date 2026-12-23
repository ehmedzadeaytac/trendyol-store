"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "Tasks", href: "/tasks" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap gap-2 text-sm font-medium">
      {links.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(link.href + "/"));

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-lg px-3 py-2 transition ${
              isActive
                ? "bg-orange-500 text-white"
                : "text-gray-700 hover:bg-orange-50 hover:text-orange-500"
            }`}
          >
            {link.title}
          </Link>
        );
      })}
    </div>
  );
}
