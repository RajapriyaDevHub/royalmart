import { useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineShoppingCart,
} from "react-icons/hi";
import type { Product } from "../../pages/home/Home.types";

import homecatfreshbanner from "../../assets/main-widget1.png";
import heroDrinks from "../../assets/home-hero-drinks.png";

type Props = {
  featuredGrocery: Product[];
  featuredDrinks: Product[];
};

type ProductSectionProps = {
  title: string;
  products: Product[];
};

const ProductSection: React.FC<ProductSectionProps> = ({ title, products }) => {
  const navigate = useNavigate();

  const handleNavigate = (id?: string) => {
    if (!id) return;
    navigate(`/product/${id}`);
  };

  const lower = title.toLowerCase();
  const isGrocery = lower.includes("grocery");
  const isDrinks = lower.includes("drinks");

  const badgeLabel = isGrocery
    ? "Fresh Pick"
    : isDrinks
    ? "Top Sips"
    : "Featured";

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    const x = el.scrollLeft;

    // ✅ tolerance fixes rounding / smooth-scroll timing
    const EPS = 2;

    setCanScrollLeft(x > EPS);
    setCanScrollRight(x < maxScrollLeft - EPS);
  };

  const scrollByOneCard = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    // ✅ compute a nice step (one card + gap)
    const card = el.querySelector<HTMLElement>('[data-feature-card="1"]');
    const step = card
      ? card.offsetWidth + 16
      : Math.round(el.clientWidth * 0.85);

    el.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });

    // ✅ re-check after smooth scroll starts/ends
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
    // when products change, reset scroll and recalc
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    requestAnimationFrame(updateScrollButtons);
  }, [products.length]);

  if (!products.length) return null;

  return (
    <section className="space-y-4">
      {/* Header: title + arrows */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm sm:text-base font-semibold text-gray-900">
            {title}
          </h4>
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

      {/* ✅ cleaner carousel: snap + padding so cards don’t look cut */}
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
            const truncatedName =
              p.name.length > 20 ? `${p.name.slice(0, 20)}...` : p.name;

            return (
              <div
                key={p.id ?? `${p.name}-${p.price}-${idx}`}
                data-feature-card={idx === 0 ? "1" : undefined}
                onClick={() => handleNavigate(p.id)}
                className="
                  snap-start
                  group relative
                  rounded-3xl bg-white/95
                  border border-slate-100
                  shadow-[0_10px_30px_rgba(15,23,42,0.06)]
                  hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]
                  hover:-translate-y-[3px]
                  transition-all duration-200
                  overflow-hidden

                  /* ✅ less broad */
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
                    {badgeLabel}
                  </span>
                </div>

                <div className="px-5 pt-7 pb-4 flex flex-col gap-4">
                  <div className="h-28 sm:h-32 rounded-2xl flex items-center justify-center overflow-hidden">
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
                        {p.category ?? "Fruits & Vegetables"}
                      </p>
                      <p
                        className="text-sm font-semibold text-slate-900 truncate"
                        title={p.name}
                      >
                        {truncatedName}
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
                        shrink-0 h-9 w-9 rounded-full
                        bg-rose-900 text-white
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

// rest of your FeaturedProducts component stays the same
const FeaturedProducts: React.FC<Props> = ({
  featuredGrocery,
  featuredDrinks,
}) => {
  return (
    <div className="space-y-6">
      <ProductSection
        title="Featured Products - Grocery"
        products={featuredGrocery}
      />

      <div className="rounded-[24px] bg-gradient-to-r from-lime-100 via-lime-50 to-emerald-100 border border-lime-200 shadow-md p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
        <div className="h-32 sm:h-40 w-full sm:w-56 rounded-2xl overflow-hidden">
          <img
            src={homecatfreshbanner}
            alt="Organic vegetables"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex-1 space-y-1">
          <p className="text-[11px] text-emerald-800 font-semibold uppercase tracking-[0.18em]">
            We supply high quality organic products
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-emerald-900 leading-snug">
            A shop for good people by good people
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-emerald-900">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce eget
            interdum lorem. Fusce gravida eget neque facilisis cursus.
          </p>
        </div>
      </div>

      <ProductSection
        title="Featured Products - Drinks"
        products={featuredDrinks}
      />

      <div className="rounded-[24px] bg-gradient-to-r from-orange-400 via-orange-300 to-orange-400 shadow-md p-5 flex flex-col sm:flex-row items-center gap-6 text-white">
        <div className="flex-1 space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold leading-snug">
            A shop for good by good people
          </h3>
          <p className="text-xs sm:text-sm max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
            egestas amet.
          </p>
          <button className="mt-1 inline-flex items-center gap-2 rounded-full bg-white text-orange-700 text-xs sm:text-sm font-semibold px-5 py-2 shadow hover:bg-amber-50 transition">
            Shop Now
            <HiOutlineChevronRight />
          </button>
        </div>

        <div className="h-32 sm:h-40 w-full sm:w-56 rounded-2xl">
          <img
            src={heroDrinks}
            alt="Bottles"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
