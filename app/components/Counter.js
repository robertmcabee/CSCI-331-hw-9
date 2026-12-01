"use client";

import { useState } from "react";

export default function Counter({ amount, cap, color }) {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col">
      <button
        type="button"
        className="cursor-pointer rounded-xl p-5 text-2xl font-semibold text-white"
        onClick={() =>
          setCount((current) => (current + amount) % (cap + amount))
        }
        style={{ backgroundColor: color }}
      >
        +{amount}
      </button>
      <p className="text-slate-800">Count: {count}</p>
    </div>
  );
}
