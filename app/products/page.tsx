import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;
  const selectedCategory = typeof category === "string" ? category : "";

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  return (
    <div>
      <h1 className="text-4xl font-bold">Products</h1>
      <p className="mt-2 text-gray-500">Explore our latest technology products.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-[200px_1fr]">
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 font-semibold">Categories</h2>

          <div className="flex flex-col gap-2 text-sm">
            <Link
              href="/products"
              className={selectedCategory === "" ? "font-semibold text-orange-500" : "text-gray-600 hover:text-orange-500"}
            >
              All Products ({products.length})
            </Link>

            {categories.map((item) => (
              <Link
                key={item}
                href={{ pathname: "/products", query: { category: item } }}
                className={selectedCategory === item ? "font-semibold text-orange-500" : "text-gray-600 hover:text-orange-500"}
              >
                {item} ({products.filter((product) => product.category === item).length})
              </Link>
            ))}
          </div>
        </aside>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
