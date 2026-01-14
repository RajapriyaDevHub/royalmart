// src/component/home/HotThisWeek.tsx
import React from "react";
import type { Product } from "../../pages/home/Home.types";
import hotThisWeekBg from "../../assets/hot-this-week.png";

type Props = {
  hotProduct: Product | null;
};

const HotThisWeek: React.FC<Props> = ({ hotProduct }) => {
  return (
    <div
      className="
        rounded-[24px] relative
        h-60 sm:h-72 lg:h-80
        overflow-hidden
        shadow-[0_18px_45px_rgba(15,23,42,0.4)]
      "
    >
      <img
        src={hotThisWeekBg}
        alt="Hot this week"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-between items-end p-5 text-right">
        <div className="space-y-2">
          <span
            className="
              inline-flex px-3 py-[3px] rounded-full
              text-[10px] font-semibold tracking-[0.22em]
              bg-black/40 text-amber-100 border border-white/10
              backdrop-blur-[1px]
            "
          >
            HOT THIS WEEK
          </span>

          <p className="text-base font-semibold text-white drop-shadow-sm max-w-[13rem] ml-auto">
            {hotProduct?.name || "Fresh breads & breakfast picks"}
          </p>

          {hotProduct?.price && (
            <p className="text-xs text-amber-100">
              From <span className="font-semibold">{hotProduct.price}</span>
            </p>
          )}
        </div>

        <button
          type="button"
          className="
            inline-flex items-center justify-center
            px-5 py-2 rounded-full
            bg-emerald-500 text-white text-xs font-semibold
            shadow-[0_10px_25px_rgba(16,185,129,0.7)]
            hover:bg-emerald-400
            hover:shadow-[0_12px_30px_rgba(16,185,129,0.9)]
            transition-all duration-200
            self-end
          "
        >
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default HotThisWeek;
