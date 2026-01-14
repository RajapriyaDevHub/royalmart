// src/component/product/CustomerReviews.tsx
import React from "react";
import type { ReviewItem } from "../../pages/product/product.types";
import { Stars } from "../../pages/product/product.ui";

type Props = {
  overallRating: number;
  totalReviews: number;
  totalAvailable: number;
  reviews: ReviewItem[];
  ratingDistribution?: Record<string, number>;
};

const CustomerReviews: React.FC<Props> = ({
  overallRating,
  totalReviews,
  totalAvailable,
  reviews,
  ratingDistribution,
}) => {
  const [query, setQuery] = React.useState("");

  const [minStars, setMinStars] = React.useState<number | "all">("all");

  const dist = React.useMemo(() => {
    if (ratingDistribution) {
      return {
        1: Number(ratingDistribution["1"] ?? 0),
        2: Number(ratingDistribution["2"] ?? 0),
        3: Number(ratingDistribution["3"] ?? 0),
        4: Number(ratingDistribution["4"] ?? 0),
        5: Number(ratingDistribution["5"] ?? 0),
      } as Record<number, number>;
    }

    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<number, number>;
    for (const r of reviews) counts[r.rating] = (counts[r.rating] || 0) + 1;
    return counts;
  }, [reviews, ratingDistribution]);

  const filtered = React.useMemo(() => {
    return reviews.filter((r) => {
      if (minStars !== "all" && r.rating !== minStars) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        r.user.toLowerCase().includes(q) ||
        (r.title || "").toLowerCase().includes(q) ||
        r.text.toLowerCase().includes(q)
      );
    });
  }, [reviews, query, minStars]);

  return (
    <div className="mt-8">
      <div className="rounded-[26px] border border-rose-50 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-rose-900">
            Customer Reviews
          </h3>

          <div className="text-[11px] text-gray-500">
            {reviews.length
              ? `Showing ${filtered.length} of ${totalAvailable}`
              : `No reviews yet`}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left summary */}
          <div className="lg:col-span-4">
            <div className="flex items-end gap-3">
              <div className="text-5xl font-semibold text-rose-900">
                {overallRating.toFixed(1)}
              </div>
              <div className="pb-1">
                <Stars rating={overallRating} />
                <div className="text-[11px] text-gray-500 mt-1">
                  Based on {totalReviews} reviews
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[5, 4, 3, 2, 1].map((s) => {
                const c = dist[s] || 0;
                const pct = totalReviews
                  ? Math.round((c / totalReviews) * 100)
                  : 0;
                return (
                  <div key={s} className="flex items-center gap-3">
                    <span className="w-10 text-[11px] text-gray-600">
                      {s} ★
                    </span>
                    <div className="h-2.5 flex-1 rounded-full bg-rose-50 overflow-hidden">
                      <div
                        className="h-full bg-rose-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[11px] text-gray-500">
                      {c}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right list */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <div className="rounded-full border border-rose-100 bg-rose-50/70 px-4 py-2 text-xs shadow-inner">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search"
                    className="w-64 bg-transparent outline-none text-xs placeholder:text-gray-400"
                  />
                </div>

                <select
                  value={minStars}
                  onChange={(e) =>
                    setMinStars(
                      e.target.value === "all" ? "all" : Number(e.target.value)
                    )
                  }
                  className="rounded-full border border-rose-100 bg-white px-4 py-2 text-xs shadow-sm outline-none"
                >
                  <option value="all">All ratings</option>
                  <option value="5">5 stars</option>
                  <option value="4">4 stars</option>
                  <option value="3">3 stars</option>
                  <option value="2">2 stars</option>
                  <option value="1">1 star</option>
                </select>
              </div>

              <div className="text-[11px] text-gray-500">
                {reviews.length ? `Filtered: ${filtered.length}` : ""}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {filtered.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-rose-50 bg-rose-50/25 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-900">
                          {r.user}
                        </p>
                        {r.verified ? (
                          <span className="text-[10px] rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 border border-emerald-100">
                            Verified buyer
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-2">
                        <Stars rating={r.rating} />
                      </div>
                    </div>

                    <span className="text-[10px] text-gray-400 whitespace-nowrap">
                      {r.dateLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-[12px] leading-relaxed text-gray-700">
                    {r.text}
                  </p>

                  {r.hasMedia && r.mediaUrl ? (
                    <div className="mt-3 h-20 w-28 rounded-xl border border-rose-100 bg-white overflow-hidden">
                      <img
                        src={r.mediaUrl}
                        alt="Review media"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="mt-4 text-[11px] text-gray-500">
                    Was this review helpful?{" "}
                    <span className="font-semibold text-rose-700">Yes</span> ·{" "}
                    <span className="font-semibold text-gray-600">No</span>
                  </div>
                </div>
              ))}

              {!filtered.length ? (
                <div className="text-center text-sm text-gray-500 py-8">
                  {reviews.length
                    ? "No reviews match your filters."
                    : "No reviews yet for this product."}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviews;
