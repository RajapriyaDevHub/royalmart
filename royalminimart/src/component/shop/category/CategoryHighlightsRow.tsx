import React, { useMemo, useRef } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { ProductCardTile } from "./ProductCardTile";

type Props = {
  title: string;
  products: Array<
    Record<string, unknown> & { _tag?: "FEATURED" | "TOP" | "NEW" }
  >;
  onProductClick: (productId: string) => void;
};

function getString(v: unknown) {
  return typeof v === "string" ? v : "";
}
function getNumber(v: unknown) {
  return typeof v === "number" ? v : undefined;
}

export const CategoryHighlightsRow: React.FC<Props> = ({
  title,
  products,
  onProductClick,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const normalized = useMemo(() => {
    return products.map((p, idx) => {
      const id =
        getString(p.productId) ||
        getString(p._id) ||
        getString(p.id) ||
        `${idx}`;

      const name =
        getString(p.name) ||
        getString(p.productName) ||
        getString(p.title) ||
        "Product";

      const subtitle =
        getString(p.subtitle) ||
        getString(p.description) ||
        getString(p.unitLabel);

      const imageUrl =
        getString(p.image) ||
        getString(p.imageUrl) ||
        getString(p.thumbnail) ||
        (Array.isArray(p.images) && typeof p.images[0] === "string"
          ? (p.images[0] as string)
          : "");

      const priceNum = getNumber(p.price) ?? getNumber(p.currentPrice);
      const priceStr =
        typeof priceNum === "number"
          ? `$${priceNum.toFixed(2)}`
          : getString(p.priceLabel) || "$0.00";

      const rating = getNumber(p.rating) ?? getNumber(p.avgRating);

      const tag =
        p._tag === "FEATURED"
          ? "Featured"
          : p._tag === "TOP"
          ? "Best seller"
          : p._tag === "NEW"
          ? "New"
          : undefined;

      return { id, name, subtitle, imageUrl, priceStr, rating, tag };
    });
  }, [products]);

  const scrollBy = (dx: number) => {
    scrollerRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  if (!normalized.length) return null;

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between">
        <div className="text-xl font-extrabold text-rose-900">{title}</div>

        <div className="flex items-center gap-2">
          <button
            className="grid h-10 w-10 place-items-center rounded-full bg-white/95 border border-rose-100 shadow-sm hover:bg-white"
            onClick={() => scrollBy(-520)}
            type="button"
            aria-label="Scroll left"
          >
            <HiChevronLeft className="text-rose-700" />
          </button>
          <button
            className="grid h-10 w-10 place-items-center rounded-full bg-white/95 border border-rose-100 shadow-sm hover:bg-white"
            onClick={() => scrollBy(520)}
            type="button"
            aria-label="Scroll right"
          >
            <HiChevronRight className="text-rose-700" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="mt-5 flex gap-6 overflow-x-auto pb-2 no-scrollbar scroll-smooth"
      >
        {normalized.map((p) => (
          <ProductCardTile
            key={p.id}
            title={p.name}
            subtitle={p.subtitle}
            price={p.priceStr}
            rating={p.rating}
            imageUrl={p.imageUrl}
            tag={p.tag}
            onClick={() => onProductClick(p.id)}
          />
        ))}
      </div>
    </section>
  );
};
