// src/component/product/ProductInfoPanel.tsx
import React from "react";
import {
  HiOutlineHeart,
  HiOutlineMinus,
  HiOutlinePlus,
  HiOutlineTruck,
  HiOutlineShieldCheck,
  HiOutlineRefresh,
  HiOutlineBadgeCheck,
} from "react-icons/hi";

import {
  clamp,
  getVariantLabel,
  formatMoney,
} from "../../pages/product/product.utils";
import { Stars } from "../../pages/product/product.ui";

type Props = {
  categoryName?: string;
  subCategoryName?: string;
  productName: string;
  overallRating: number;
  totalReviews: number;

  priceNow?: number;
  priceOld?: number;
  discountLabel?: string | null;

  productDescription?: string;

  variants: unknown[];
  activeVariantIdx: number;
  setActiveVariantIdx: (idx: number) => void;

  qty: number;
  setQty: React.Dispatch<React.SetStateAction<number>>;
};

const ProductInfoPanel: React.FC<Props> = ({
  categoryName,
  subCategoryName,
  productName,
  overallRating,
  totalReviews,
  priceNow,
  priceOld,
  discountLabel,
  productDescription,
  variants,
  activeVariantIdx,
  setActiveVariantIdx,
  qty,
  setQty,
}) => {
  const showVariants = variants.length > 0;

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => q + 1);

  const safeRating = clamp(overallRating || 0, 0, 5);

  return (
    <div className="lg:col-span-5 flex">
      <div className="flex flex-col flex-1 lg:min-h-[560px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-500">
          {(categoryName || "Category") +
            " · " +
            (subCategoryName || "Subcategory")}
        </p>

        <h1 className="mt-2 text-2xl font-semibold text-rose-900 sm:text-4xl leading-tight">
          {productName}
        </h1>

        <div className="mt-2 flex items-center gap-2">
          <Stars rating={safeRating} />
          <span className="text-xs font-semibold text-gray-800">
            {safeRating ? safeRating.toFixed(1) : "0.0"}
          </span>
          <span className="text-[11px] text-gray-400">
            ({totalReviews} reviews)
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-2xl font-semibold text-rose-900">
            {formatMoney(priceNow)}
          </span>
          {typeof priceOld === "number" ? (
            <span className="text-xs text-gray-400 line-through">
              {formatMoney(priceOld)}
            </span>
          ) : null}
          {discountLabel ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              {discountLabel}
            </span>
          ) : null}
        </div>

        {productDescription ? (
          <p className="mt-3 text-[12.5px] leading-relaxed text-gray-600">
            {productDescription}
          </p>
        ) : null}

        {/* Pack size */}
        <div className="mt-5 space-y-2 pt-1">
          <p className="text-[11px] font-semibold text-gray-700">Pack size</p>

          {showVariants ? (
            <div className="flex flex-wrap gap-2">
              {variants.map((v, idx) => {
                const active = idx === activeVariantIdx;
                return (
                  <button
                    key={String(getVariantLabel(v)) + idx}
                    type="button"
                    onClick={() => setActiveVariantIdx(idx)}
                    className={
                      "rounded-full px-4 py-1.5 text-xs font-semibold border transition-all " +
                      (active
                        ? "border-rose-600 bg-rose-50 text-rose-800 shadow-sm"
                        : "border-rose-100 bg-rose-50/60 text-gray-700 hover:border-rose-300")
                    }
                  >
                    {getVariantLabel(v)}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-full px-4 py-1.5 text-xs font-semibold border border-rose-600 bg-rose-50 text-rose-800 shadow-sm"
              >
                Default
              </button>
            </div>
          )}
        </div>

        {/* Qty + actions (ONE LINE) */}
        <div className="mt-5 flex items-center gap-3">
          {/* qty */}
          <div className="inline-flex items-center rounded-full border border-rose-100 bg-rose-50/70 px-3 py-1 shadow-inner shrink-0">
            <button
              type="button"
              onClick={dec}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-800 shadow-sm hover:bg-rose-50"
            >
              <HiOutlineMinus />
            </button>

            <span className="mx-3 min-w-[1.5rem] text-center text-sm font-semibold text-gray-800">
              {qty}
            </span>

            <button
              type="button"
              onClick={inc}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-900 text-white shadow-md hover:bg-rose-800"
            >
              <HiOutlinePlus />
            </button>
          </div>

          {/* add to cart */}
          <button
            type="button"
            className="flex-1 min-w-0 rounded-full bg-rose-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-rose-800 whitespace-nowrap"
          >
            Add to cart
          </button>

          {/* wishlist */}
          <button
            type="button"
            className="h-11 w-11 rounded-full border border-rose-100 bg-white text-rose-700 shadow-sm hover:bg-rose-50 shrink-0"
            aria-label="Add to wishlist"
            title="Add to wishlist"
          >
            <HiOutlineHeart className="mx-auto" />
          </button>
        </div>

        {/* trust icons bottom aligned */}
        <div className="mt-auto pt-4 grid grid-cols-2 gap-3 text-[11px] text-gray-600 sm:grid-cols-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-50 bg-rose-50/60 px-3 py-3 text-center">
            <HiOutlineShieldCheck className="text-lg text-emerald-700" />
            <p className="mt-1 font-semibold text-gray-800">Safe</p>
            <p className="text-[10px] text-gray-500">Quality checked</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-50 bg-rose-50/60 px-3 py-3 text-center">
            <HiOutlineTruck className="text-lg text-rose-800" />
            <p className="mt-1 font-semibold text-gray-800">Delivery</p>
            <p className="text-[10px] text-gray-500">Fast slots</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-50 bg-rose-50/60 px-3 py-3 text-center">
            <HiOutlineRefresh className="text-lg text-rose-600" />
            <p className="mt-1 font-semibold text-gray-800">Returns</p>
            <p className="text-[10px] text-gray-500">Easy help</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-50 bg-rose-50/60 px-3 py-3 text-center">
            <HiOutlineBadgeCheck className="text-lg text-emerald-700" />
            <p className="mt-1 font-semibold text-gray-800">Trusted</p>
            <p className="text-[10px] text-gray-500">Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoPanel;
