import React from "react";
import { HiOutlineHeart } from "react-icons/hi";

type Props = {
  title: string;
  subtitle?: string;
  price: string;
  unit?: string;
  rating?: number;
  imageUrl?: string;
  tag?: string;
  onClick?: () => void;
};

export const ProductCardTile: React.FC<Props> = ({
  title,
  subtitle,
  price,
  unit,
  rating,
  imageUrl,
  tag,
  onClick,
}) => {
  return (
    <div
      className="group relative w-[285px] shrink-0 rounded-3xl bg-white/95 border border-rose-100 shadow-sm hover:shadow-md transition overflow-hidden cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onClick?.();
      }}
    >
      {/* tag + wishlist */}
      <div className="absolute left-4 top-4 z-10">
        {tag ? (
          <span className="inline-flex items-center rounded-full bg-rose-900 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {tag}
          </span>
        ) : null}
      </div>

      <button
        className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 border border-rose-100 shadow-sm hover:bg-white"
        onClick={(e) => {
          e.stopPropagation();
          // wishlist hook later
        }}
        aria-label="Add to wishlist"
        type="button"
      >
        <HiOutlineHeart className="text-rose-800" />
      </button>

      {/* image */}
      <div className="px-6 pt-6">
        <div className="h-[140px] w-full overflow-hidden rounded-2xl bg-rose-50">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              loading="lazy"
            />
          ) : null}
        </div>
      </div>

      {/* content */}
      <div className="px-6 pt-4 pb-5">
        <div className="text-sm font-semibold text-slate-900">{title}</div>
        {subtitle ? (
          <div className="mt-1 text-xs text-slate-500">{subtitle}</div>
        ) : null}

        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <div className="text-lg font-extrabold text-emerald-900">
              {price}
            </div>
            {unit ? <div className="text-xs text-slate-400">{unit}</div> : null}
          </div>

          {typeof rating === "number" ? (
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="text-amber-500">★</span>
              <span className="font-semibold">{rating.toFixed(1)}</span>
            </div>
          ) : null}
        </div>

        <button
          className="mt-4 w-full rounded-full bg-rose-900 py-3 text-sm font-semibold text-white hover:bg-rose-800 transition flex items-center justify-center gap-2"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            // add-to-cart hook later
          }}
        >
          <span className="text-white">🛒</span>
          Add to cart
        </button>
      </div>
    </div>
  );
};
