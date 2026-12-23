import Link from "next/link";
import type { ReactNode } from "react";
import { categories, products } from "@/lib/products";

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[200px_1fr]">
      <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-semibold">Categories</h2>

        <div className="flex flex-col gap-2 text-sm text-gray-600">
          <Link href="/products" className="hover:text-orange-500">
            All Products ({products.length})
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              href={{ pathname: "/products", query: { category } }}
              className="hover:text-orange-500"
            >
              {category} ({products.filter((product) => product.category === category).length})
            </Link>
          ))}
        </div>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
