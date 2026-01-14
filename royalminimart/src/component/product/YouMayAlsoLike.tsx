// src/component/product/YouMayAlsoLike.tsx
import React from "react";
import type { RelatedProduct } from "../../pages/product/product.types";
import { formatMoney } from "../../pages/product/product.utils";
import { Stars } from "../../pages/product/product.ui";

const DUMMY_RELATED: RelatedProduct[] = [
  {
    id: "r1",
    brand: "VIVA NATURALS",
    name: "Turmeric Clarifying Face Wash",
    image: "https://picsum.photos/id/1062/600/600",
    price: 24,
    badge: "NEW",
    rating: 4.6,
    reviews: 24,
  },
  {
    id: "r2",
    brand: "ISTREE",
    name: "Hyaluronic Acid Toner Plus",
    image: "https://picsum.photos/id/1060/600/600",
    price: 34,
    badge: "LIMITED OFFER",
    rating: 4.7,
    reviews: 67,
  },
  {
    id: "r3",
    brand: "FRE",
    name: "Purify Body",
    image: "https://picsum.photos/id/1059/600/600",
    price: 24,
    oldPrice: 30,
    badge: "BEST SELLER",
    rating: 4.9,
    reviews: 214,
  },
  {
    id: "r4",
    brand: "THE ORDINARY",
    name: "Squalane Cleanser",
    image: "https://picsum.photos/id/1061/600/600",
    price: 36,
    badge: "BEST SELLER",
    rating: 4.5,
    reviews: 80,
  },
];

function RelatedCarousel({
  title,
  items,
}: {
  title: string;
  items: RelatedProduct[];
}) {
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = React.useState(false);
  const [canRight, setCanRight] = React.useState(false);

  const update = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const EPS = 2;
    setCanLeft(el.scrollLeft > EPS);
    setCanRight(el.scrollLeft < max - EPS);
  };

  const scrollByCard = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-rel-card="1"]');
    const step = card
      ? card.offsetWidth + 16
      : Math.round(el.clientWidth * 0.85);
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
    requestAnimationFrame(update);
    setTimeout(update, 250);
    setTimeout(update, 450);
  };

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update as EventListener);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!items.length) return null;

  return (
    <div className="rounded-[26px] border border-rose-50 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-rose-900">{title}</h3>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            disabled={!canLeft}
            className={`h-9 w-9 rounded-full border bg-white text-rose-700 shadow-sm hover:bg-rose-50 transition ${
              !canLeft ? "opacity-30 cursor-not-allowed hover:bg-white" : ""
            }`}
            aria-label="Scroll left"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            disabled={!canRight}
            className={`h-9 w-9 rounded-full border bg-white text-rose-700 shadow-sm hover:bg-rose-50 transition ${
              !canRight ? "opacity-30 cursor-not-allowed hover:bg-white" : ""
            }`}
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-4 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory"
      >
        {/* ✅ items-stretch makes every card same height */}
        <div className="flex gap-4 pr-4 items-stretch">
          {items.map((x, idx) => (
            <div
              key={x.id}
              data-rel-card={idx === 0 ? "1" : undefined}
              className="
                snap-start rounded-3xl border border-rose-50 bg-rose-50/30
                shadow-[0_10px_30px_rgba(15,23,42,0.06)]
                overflow-hidden min-w-[220px] sm:min-w-[240px] md:min-w-[260px]
                flex flex-col h-full
              "
            >
              {/* ✅ Image block becomes the anchor for the badge */}
              <div className="p-4">
                <div className="relative h-40 rounded-2xl bg-white overflow-hidden border border-rose-50 flex items-center justify-center">
                  {x.badge ? (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-white/95 border border-rose-100 px-3 py-1 text-[10px] font-semibold text-rose-800 shadow-sm leading-none">
                      {x.badge}
                    </span>
                  ) : null}

                  <img
                    src={x.image}
                    alt={x.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* ✅ flex-1 + mt-auto keeps bottoms aligned */}
              <div className="px-4 pb-4 flex flex-col flex-1">
                <p className="text-[10px] uppercase tracking-[0.12em] text-gray-400">
                  {x.brand || "ROYAL MINI MART"}
                </p>

                {/* reserve a consistent title height (2 lines) */}
                <p className="mt-1 text-sm font-semibold text-gray-900 line-clamp-2 min-h-[40px]">
                  {x.name}
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <Stars rating={x.rating ?? 0} />
                  <span className="text-[10px] text-gray-400">
                    ({x.reviews ?? 0})
                  </span>
                </div>

                <div className="mt-auto pt-3 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-rose-900">
                      {formatMoney(x.price)}
                    </span>
                    {x.oldPrice ? (
                      <span className="text-xs text-gray-400 line-through">
                        {formatMoney(x.oldPrice)}
                      </span>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    className="rounded-full bg-rose-900 px-4 py-2 text-[11px] font-semibold text-white shadow-md hover:bg-rose-800 transition"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const YouMayAlsoLike: React.FC<{ show: boolean }> = ({ show }) => {
  if (!show) return null;
  return (
    <div className="mt-8">
      <RelatedCarousel title="You May Also Like" items={DUMMY_RELATED} />
    </div>
  );
};

export default YouMayAlsoLike;
