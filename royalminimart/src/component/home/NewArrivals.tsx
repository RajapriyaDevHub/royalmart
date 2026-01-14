import { useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineShoppingCart,
} from "react-icons/hi";
import type { Product } from "../../pages/home/Home.types";

type Props = {
  products: Product[];
};

const NewArrivals: React.FC<Props> = ({ products }) => {
  const navigate = useNavigate();

  const handleNavigate = (id?: string) => {
    if (!id) return;
    navigate(`/product/${id}`);
  };

  // ✅ Hooks MUST be called before any conditional return
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    const x = el.scrollLeft;

    const EPS = 2;
    setCanScrollLeft(x > EPS);
    setCanScrollRight(x < maxScrollLeft - EPS);
  };

  const scrollByOneCard = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>('[data-arrival-card="1"]');
    const step = firstCard
      ? firstCard.offsetWidth + 16
      : Math.round(el.clientWidth * 0.85);

    el.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });

    requestAnimationFrame(updateScrollButtons);
    setTimeout(updateScrollButtons, 250);
    setTimeout(updateScrollButtons, 450);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollButtons();
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      el.removeEventListener("scroll", updateScrollButtons as EventListener);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    requestAnimationFrame(updateScrollButtons);
  }, [products.length]);

  // ✅ Now it’s safe to return conditionally
  if (!products.length) return null;

  return (
    <section className="space-y-4">
      {/* Title + arrows (View all removed) */}
      <div className="flex items-baseline justify-between">
        <div>
          <h4 className="text-sm sm:text-base font-semibold text-gray-900">
            New Arrivals
          </h4>
          <p className="text-[11px] text-gray-500 mt-1">
            Just added for you from our latest stock.
          </p>
          <div className="mt-1 h-[2px] w-16 bg-rose-700 rounded-full" />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByOneCard("left")}
            disabled={!canScrollLeft}
            className={`
              inline-flex items-center justify-center
              h-9 w-9 rounded-full border bg-white
              shadow-sm text-rose-700 transition
              hover:bg-rose-50
              ${
                !canScrollLeft
                  ? "opacity-30 cursor-not-allowed hover:bg-white"
                  : ""
              }
            `}
            aria-label="Scroll left"
          >
            <HiOutlineChevronLeft className="text-lg" />
          </button>

          <button
            type="button"
            onClick={() => scrollByOneCard("right")}
            disabled={!canScrollRight}
            className={`
              inline-flex items-center justify-center
              h-9 w-9 rounded-full border bg-white
              shadow-sm text-rose-700 transition
              hover:bg-rose-50
              ${
                !canScrollRight
                  ? "opacity-30 cursor-not-allowed hover:bg-white"
                  : ""
              }
            `}
            aria-label="Scroll right"
          >
            <HiOutlineChevronRight className="text-lg" />
          </button>
        </div>
      </div>

      {/* Horizontal scroll (ALL products) */}
      <div
        ref={scrollRef}
        className="
          overflow-x-auto overflow-y-hidden scrollbar-hide
          scroll-smooth snap-x snap-mandatory
          px-1 -mx-1
        "
      >
        <div className="flex gap-4 py-1 pr-4">
          {products.map((p, idx) => {
            const rawName = p.name ?? "";
            const displayName =
              rawName.length > 20 ? `${rawName.slice(0, 20)}...` : rawName;

            return (
              <div
                key={(p.id ?? p.name) + String(p.price) + String(idx)}
                onClick={() => handleNavigate(p.id)}
                data-arrival-card={idx === 0 ? "1" : undefined}
                className="
                  snap-start
                  group relative
                  rounded-3xl
                  bg-white/95
                  border border-slate-100
                  shadow-[0_10px_30px_rgba(15,23,42,0.06)]
                  hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]
                  hover:-translate-y-[3px]
                  transition-all duration-200
                  overflow-hidden
                  min-w-[220px] sm:min-w-[240px] md:min-w-[260px] lg:min-w-[280px]
                "
              >
                <div className="absolute left-4 top-3 z-10">
                  <span
                    className="
                      inline-flex items-center px-3 py-[3px]
                      rounded-full text-[10px] font-semibold
                      bg-amber-50 text-amber-700 border border-amber-100
                      shadow-[0_4px_10px_rgba(251,191,36,0.35)]
                    "
                  >
                    New
                  </span>
                </div>

                <div className="px-5 pt-7 pb-4 flex flex-col gap-4">
                  <div className="h-28 sm:h-32 rounded-2xl flex items-center justify-center overflow-hidden bg-gray-50">
                    {p.img && (
                      <img
                        src={p.img}
                        alt={p.name}
                        className="max-h-full w-auto transition-transform duration-200 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-[11px] text-slate-400">
                        {p.category ?? "New arrival"}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {displayName}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[13px] font-semibold text-emerald-700">
                          {p.price}
                        </span>
                        {p.oldPrice && (
                          <span className="text-[11px] text-slate-400 line-through">
                            {p.oldPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="
                        shrink-0
                        h-9 w-9
                        rounded-full
                        bg-rose-900
                        text-white
                        flex items-center justify-center
                        shadow-[0_8px_18px_rgba(136,19,55,0.55)]
                        hover:bg-rose-800
                        hover:shadow-[0_10px_24px_rgba(136,19,55,0.75)]
                        transition-all duration-200
                      "
                      aria-label={`Add ${p.name} to cart`}
                    >
                      <HiOutlineShoppingCart className="text-[15px]" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
