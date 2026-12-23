import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

type QueryValue = string | string[] | undefined;

interface ProductsPageProps {
  searchParams: Promise<{
    category?: QueryValue;
    search?: QueryValue;
    sort?: QueryValue;
  }>;
}

function getValue(value: QueryValue) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const query = await searchParams;

  const category = getValue(query.category);
  const search = getValue(query.search);
  const sort = getValue(query.sort);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = !category || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sort === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <section>
      <h1 className="text-4xl font-bold">{category || "All Products"}</h1>
      <p className="mt-2 text-gray-500">Explore our latest technology products.</p>

      <form action="/products" method="GET" className="mt-6 flex flex-wrap gap-3">
        <input type="hidden" name="category" value={category} />

        <input
          type="text"
          name="search"
          defaultValue={search}
          placeholder="Search products..."
          className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-orange-500"
        />

        <select
          name="sort"
          defaultValue={sort}
          className="rounded-lg border border-gray-300 bg-white p-3"
        >
          <option value="">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>

        <button className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600">
          Apply
        </button>
      </form>

      <p className="my-5 text-sm text-gray-500">{filteredProducts.length} products found</p>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500">
          No products found. Try another search.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
