"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex items-center rounded-lg border border-gray-300">
      <button
        type="button"
        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
        className="px-4 py-2 text-lg hover:bg-gray-100"
      >
        −
      </button>
      <span className="w-10 text-center font-semibold">{quantity}</span>
      <button
        type="button"
        onClick={() => setQuantity((prev) => prev + 1)}
        className="px-4 py-2 text-lg hover:bg-gray-100"
      >
        +
      </button>
    </div>
  );
}
