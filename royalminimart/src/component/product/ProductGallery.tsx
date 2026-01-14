// src/component/product/ProductGallery.tsx
import React from "react";
import type { Thumb } from "../../pages/product/product.types";

type Props = {
  thumbs: Thumb[];
  activeImg: number;
  setActiveImg: (idx: number) => void;
  badge?: "BEST SELLER" | "FEATURED";
  productName: string;
};

const ProductGallery: React.FC<Props> = ({
  thumbs,
  activeImg,
  setActiveImg,
  badge,
  productName,
}) => {
  const mainImage = thumbs[activeImg]?.url || "";

  return (
    <div className="lg:col-span-7">
      <div className="flex gap-4">
        {/* thumbnails */}
        <div className="w-[92px]">
          <div className="flex max-h-[520px] flex-col gap-3 overflow-y-auto pr-1">
            {thumbs.map((t, idx) => (
              <button
                key={t.url + idx}
                onClick={() => setActiveImg(idx)}
                className={
                  "h-20 w-20 overflow-hidden rounded-2xl border bg-white shadow-sm transition " +
                  (idx === activeImg
                    ? "border-rose-300 ring-2 ring-rose-200"
                    : "border-rose-50 hover:border-rose-200")
                }
                aria-label={`Thumbnail ${idx + 1}`}
                type="button"
              >
                <img
                  src={t.url}
                  alt={t.altText || productName}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* main image */}
        <div className="relative flex-1 rounded-[28px] border border-rose-50 bg-rose-50/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] overflow-hidden">
          {badge ? (
            <div className="absolute left-5 top-5 z-10">
              <span className="rounded-full bg-white/95 border border-rose-100 px-3 py-1 text-[10px] font-semibold text-rose-800 shadow-sm">
                {badge}
              </span>
            </div>
          ) : null}

          <div className="flex min-h-[560px] items-center justify-center p-6">
            {mainImage ? (
              <img
                src={mainImage}
                alt={productName}
                className="max-h-[520px] w-auto max-w-[92%] object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,0.18)]"
              />
            ) : (
              <div className="text-xs text-gray-500">No image</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;
