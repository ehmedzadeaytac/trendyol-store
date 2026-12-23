import Link from "next/link";
import type { Product } from "@/lib/products";
import { getAverageRating, getCommentsByProductId } from "@/lib/comments";
import LikeButton from "./LikeButton";
import StarRating from "./StarRating";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const productComments = getCommentsByProductId(product.id);
  const averageRating = getAverageRating(productComments);

  return (
    <article className="relative rounded-2xl border border-gray-200 bg-white p-4 transition hover:shadow-lg">
      <div className="absolute right-6 top-6">
        <LikeButton />
      </div>

      <Link href={`/products/${product.id}`}>
        <div className="flex h-40 items-center justify-center rounded-xl bg-gray-100 text-6xl">
          {product.icon}
        </div>

        <p className="mt-4 text-xs text-gray-500">{product.category}</p>
        <h2 className="mt-1 font-semibold text-gray-900 hover:text-orange-500">
          {product.name}
        </h2>
      </Link>

      <div className="mt-2 flex items-center gap-2 text-sm">
        <StarRating rating={averageRating} />
        <span className="text-gray-500">
          {averageRating.toFixed(1)} ({productComments.length})
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-xl font-bold text-orange-500">${product.price}</span>
        {product.oldPrice && (
          <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
        )}
      </div>
    </article>
  );
}
