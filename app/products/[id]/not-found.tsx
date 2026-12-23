import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
      <p className="text-7xl">📦</p>
      <h1 className="mt-5 text-3xl font-bold">Product Not Found</h1>
      <p className="my-5 text-gray-500">This product does not exist or has been removed.</p>
      <Link
        href="/products"
        className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
      >
        Back to Products
      </Link>
    </div>
  );
}
