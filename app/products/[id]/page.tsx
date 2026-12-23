import Link from "next/link";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import CommentSection from "@/components/CommentSection";
import LikeButton from "@/components/LikeButton";
import QuantitySelector from "@/components/QuantitySelector";
import StarRating from "@/components/StarRating";
import { getAverageRating, getCommentsByProductId } from "@/lib/comments";
import { getDiscountPercent, getProductById } from "@/lib/products";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const productComments = getCommentsByProductId(product.id);
  const averageRating = getAverageRating(productComments);
  const discount = getDiscountPercent(product);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-4">
        <BackButton />

        <div className="flex flex-wrap gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-orange-500">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-orange-500">Products</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>
      </div>

      <section className="grid gap-8 rounded-2xl border border-gray-200 bg-white p-6 md:grid-cols-2">
        <div className="flex min-h-72 items-center justify-center rounded-xl bg-gray-100 text-9xl">
          {product.icon}
        </div>

        <div>
          <p className="text-sm text-orange-500">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <StarRating rating={averageRating} />
            <span className="text-gray-500">
              {averageRating.toFixed(1)} ({productComments.length} reviews)
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-bold text-orange-500">${product.price}</span>
            {product.oldPrice && (
              <>
                <span className="text-gray-400 line-through">${product.oldPrice}</span>
                <span className="rounded bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-gray-600">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantitySelector />
            <button
              type="button"
              className="rounded-lg bg-orange-500 px-6 py-2.5 font-semibold text-white transition hover:bg-orange-600"
            >
              🛒 Add to Cart
            </button>
            <LikeButton />
          </div>
        </div>
      </section>

      <CommentSection productId={product.id} initialComments={productComments} />
    </div>
  );
}
