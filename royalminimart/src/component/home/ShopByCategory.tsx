// src/component/home/ShopByCategory.tsx
import React, { useEffect, useRef, useState } from "react";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import type { HomeCategoryItem } from "../../pages/home/Home.types";

type Props = {
  categories: HomeCategoryItem[];
  isLoading: boolean;
  error: string | null;
};

// ✅ Extra optional fields that may come from your dashboard API
// (keeps your existing UI/style intact, and removes all `any` usage)
type CategoryExtras = {
  productType?: string;
  categoryImageUrl?: string;
  subcategories?: unknown[];
  priceRanges?: unknown[];
};

const ShopByCategory: React.FC<Props> = ({ categories, isLoading, error }) => {
  const navigate = useNavigate();

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    const amount = el.clientWidth * 0.7;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const handleCategoryClick = (c: HomeCategoryItem) => {
    const extra = c as HomeCategoryItem & CategoryExtras;

    // ✅ IMPORTANT: your App.tsx route is "/shop/category/:categoryId"
    // so navigate to that (this fixes the empty page issue).
    navigate(`/shop/category/${c.categoryId}`, {
      state: {
        categoryId: c.categoryId,
        productType: extra.productType,
        category: c,
        categories,
        subcategories: extra.subcategories ?? [],
        priceRanges: extra.priceRanges ?? [],
      },
    });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollButtons();
    el.addEventListener("scroll", updateScrollButtons);
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(updateScrollButtons);
    return () => cancelAnimationFrame(id);
  }, [categories.length]);

  return (
    <section className="mt-2">
      <div className="text-center mb-3">
        <h3 className="text-lg sm:text-xl font-semibold text-rose-900">
          Shop by category
        </h3>
        <div className="mt-1 h-[2px] w-16 bg-rose-700 mx-auto rounded-full" />
        {isLoading && (
          <p className="mt-1 text-[11px] text-gray-500">
            Loading categories for you…
          </p>
        )}
        {error && !isLoading && (
          <p className="mt-1 text-[11px] text-red-500">{error}</p>
        )}
      </div>

      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <div className="flex items-center gap-2 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            disabled={!canScrollLeft}
            className={`
              hidden sm:flex items-center justify-center
              h-8 w-8 rounded-full border bg-white shadow
              text-rose-700 hover:bg-rose-50 transition
              ${
                !canScrollLeft ? "opacity-30 cursor-default hover:bg-white" : ""
              }
            `}
            aria-label="Scroll left"
          >
            <HiOutlineChevronLeft className="text-lg" />
          </button>

          <div
            ref={scrollRef}
            className="flex-1 overflow-x-auto overflow-y-hidden scrollbar-hide"
          >
            <div className="flex gap-5 py-3">
              {categories.length === 0 && !isLoading && !error && (
                <p className="text-xs text-gray-500">
                  No categories available right now.
                </p>
              )}

              {categories.map((c) => {
                const extra = c as HomeCategoryItem & CategoryExtras;

                return (
                  <button
                    type="button"
                    key={c.categoryId}
                    onClick={() => handleCategoryClick(c)}
                    className="
                      flex flex-col items-center gap-2
                      min-w-[150px] sm:min-w-[170px]
                      group
                    "
                    aria-label={`Open ${c.categoryName}`}
                  >
                    <div className="relative">
                      <div
                        className="
                          relative
                          h-32 w-32 sm:h-36 sm:w-36
                          rounded-full
                          bg-white
                          flex items-center justify-center
                          shadow-[0_8px_22px_rgba(15,23,42,0.12)]
                          transition-all duration-200
                          group-hover:-translate-y-[3px]
                          group-hover:shadow-[0_12px_28px_rgba(148,27,75,0.25)]
                        "
                      >
                        <img
                          src={
                            extra.categoryImageUrl ||
                            "https://via.placeholder.com/200?text=Category"
                          }
                          alt={c.categoryName}
                          className="
                            h-[92%] w-[92%]
                            rounded-full
                            object-cover
                          "
                        />
                      </div>

                      <div
                        className="
                          pointer-events-none
                          absolute inset-0
                          rounded-full
                          ring-[2px] ring-white/80
                          bg-transparent
                          transition-all duration-200
                          group-hover:ring-rose-200/90
                          group-hover:bg-rose-50/40
                        "
                      />
                    </div>

                    <p className="text-[12px] sm:text-[13px] text-gray-700 text-center max-w-[170px]">
                      {c.categoryName}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            disabled={!canScrollRight}
            className={`
              hidden sm:flex items-center justify-center
              h-8 w-8 rounded-full border bg-white shadow
              text-rose-700 hover:bg-rose-50 transition
              ${
                !canScrollRight
                  ? "opacity-30 cursor-default hover:bg-white"
                  : ""
              }
            `}
            aria-label="Scroll right"
          >
            <HiOutlineChevronRight className="text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
