"use client";

import { useState, type FormEvent } from "react";
import { getAverageRating, type Comment } from "@/lib/comments";
import StarRating from "./StarRating";

interface CommentSectionProps {
  productId: number;
  initialComments: Comment[];
}

export default function CommentSection({
  productId,
  initialComments,
}: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [error, setError] = useState("");

  const averageRating = getAverageRating(comments);

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = comments.filter((comment) => comment.rating === star).length;
    const percent = comments.length === 0 ? 0 : Math.round((count / comments.length) * 100);
    return { star, percent };
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (text.trim() === "" || rating === 0) {
      setError("Please write a comment and choose a rating.");
      return;
    }

    const newComment: Comment = {
      id: Date.now(),
      productId,
      author: "You",
      text: text.trim(),
      rating,
      date: new Date().toISOString().slice(0, 10),
    };

    setComments([newComment, ...comments]);
    setText("");
    setRating(0);
    setError("");
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <h2 className="text-2xl font-bold">Comments ({comments.length})</h2>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold">
              {averageRating.toFixed(1)}
              <span className="text-base text-gray-400"> / 5</span>
            </p>
            <StarRating rating={averageRating} />
          </div>

          <div className="w-44 space-y-1">
            {distribution.map((item) => (
              <div key={item.star} className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3">{item.star}</span>
                <div className="h-2 flex-1 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-orange-500"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <span className="w-8 text-right">{item.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-3">
        <h3 className="font-semibold">Write a comment</h3>

        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Share your experience with this product..."
          rows={3}
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Your rating:</span>
            <div onMouseLeave={() => setHoverRating(0)}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  aria-label={`${star} stars`}
                  className={`text-2xl transition ${
                    star <= (hoverRating || rating) ? "text-amber-400" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-orange-500 px-5 py-2 font-semibold text-white transition hover:bg-orange-600"
          >
            Post Comment
          </button>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}
      </form>

      <ul className="mt-8 divide-y divide-gray-100">
        {comments.map((comment) => (
          <li key={comment.id} className="flex gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
              {comment.author[0]}
            </div>
            <div>
              <p className="font-semibold">
                {comment.author}
                <span className="ml-2 text-xs font-normal text-gray-400">{comment.date}</span>
              </p>
              <StarRating rating={comment.rating} />
              <p className="mt-1 text-gray-700">{comment.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
