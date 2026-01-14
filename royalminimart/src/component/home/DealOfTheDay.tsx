// src/component/home/DealOfTheDay.tsx
import React from "react";
import type { Product } from "../../pages/home/Home.types";
import dealOfTheDayFallback from "../../assets/deal-of-the-day.png";

type Props = {
  dealProduct: Product | null;
};

const DealOfTheDay: React.FC<Props> = ({ dealProduct }) => {
  return (
    <div className="rounded-[22px] bg-gradient-to-b from-rose-50 via-white to-rose-100 border border-rose-100/80 shadow-[0_12px_30px_rgba(244,63,94,0.12)] overflow-hidden flex flex-col">
      <div className="px-5 py-3 flex items-center justify-between bg-rose-50/70 border-b border-rose-100/80">
        <span className="text-xs font-semibold text-gray-800">
          Deal of the day
        </span>
        {dealProduct?.discount ? (
          <span className="text-[11px] font-semibold text-rose-700 bg-white/80 px-2.5 py-1 rounded-full shadow-sm">
            -{dealProduct.discount}% OFF
          </span>
        ) : (
          <span className="text-[11px] font-semibold text-rose-700 bg-white/80 px-2.5 py-1 rounded-full shadow-sm">
            Special
          </span>
        )}
      </div>

      <div className="px-5 pt-5 pb-5 flex flex-col items-center text-center gap-3">
        <div className="relative mb-1">
          <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-white shadow-[0_10px_25px_rgba(15,23,42,0.18)] overflow-hidden ring-4 ring-white">
            <img
              src={dealProduct?.img || dealOfTheDayFallback}
              alt={dealProduct?.name || "Deal of the day"}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-rose-200/70" />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-900">
            {dealProduct?.name || "Brazilian Coffee Beans"}
          </p>
          <p className="text-[13px] font-semibold text-emerald-700">
            {dealProduct?.price || "$16.53"}
          </p>
          {dealProduct?.oldPrice && (
            <p className="text-[11px] text-gray-400 line-through">
              {dealProduct.oldPrice}
            </p>
          )}
        </div>

        <button
          className="
            mt-1 inline-flex items-center justify-center
            w-full max-w-[160px]
            rounded-full bg-rose-900 text-white
            text-[11px] font-semibold px-5 py-2
            shadow-[0_10px_24px_rgba(159,18,57,0.55)]
            hover:bg-rose-800 hover:shadow-[0_12px_28px_rgba(159,18,57,0.7)]
            transition-all duration-200
          "
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default DealOfTheDay;
