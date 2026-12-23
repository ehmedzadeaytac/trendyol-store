interface StarRatingProps {
  rating: number;
}

export default function StarRating({ rating }: StarRatingProps) {
  const filledStars = Math.round(rating);

  return (
    <span className="text-amber-400">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= filledStars ? "" : "text-gray-300"}>
          ★
        </span>
      ))}
    </span>
  );
}
