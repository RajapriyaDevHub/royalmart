import React from "react";
import { HiOutlineStar, HiStar } from "react-icons/hi";

export function Stars({ rating = 0 }: { rating?: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) =>
        i + 1 <= filled ? (
          <HiStar key={i} className="h-4 w-4" />
        ) : (
          <HiOutlineStar key={i} className="h-4 w-4" />
        )
      )}
    </div>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
      {children}
    </span>
  );
}
