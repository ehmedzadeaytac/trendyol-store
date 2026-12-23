"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setLiked((prev) => !prev)}
      aria-label={liked ? "Remove from favorites" : "Add to favorites"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border text-lg transition ${
        liked
          ? "border-orange-500 bg-orange-50 text-orange-500"
          : "border-gray-200 bg-white text-gray-400 hover:text-orange-500"
      }`}
    >
      {liked ? "♥" : "♡"}
    </button>
  );
}
