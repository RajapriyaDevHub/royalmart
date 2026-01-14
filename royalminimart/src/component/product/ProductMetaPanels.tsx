// src/component/product/ProductMetaPanels.tsx
import React from "react";
import { formatMoney } from "../../pages/product/product.utils";
import { Pill } from "../../pages/product/product.ui";
import type { ProductDetailsApi } from "../../pages/product/product.types";

type Props = {
  p: ProductDetailsApi;
  isBundle: boolean;
};

const ProductMetaPanels: React.FC<Props> = ({ p, isBundle }) => {
  const tags = Array.isArray(p.productTags) ? p.productTags : [];

  return (
    <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-8 rounded-[26px] border border-rose-50 bg-rose-50/35 p-6">
        <h3 className="text-sm font-semibold text-gray-800">Detail</h3>
        <p className="mt-2 text-[12px] leading-relaxed text-gray-700">
          {p.productDescription ||
            "No additional product details available for this item."}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Pill>Secure payments</Pill>
          <Pill>Fast delivery</Pill>
          <Pill>Fresh products</Pill>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div className="rounded-[26px] border border-rose-50 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-800">Offers & tags</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.length ? (
              tags.map((t) => <Pill key={t}>{t}</Pill>)
            ) : (
              <span className="text-[11px] text-gray-500">No tags</span>
            )}
          </div>
        </div>

        <div className="rounded-[26px] border border-rose-50 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-800">
            Product bundles
          </h3>

          {Array.isArray(p.bundles) && p.bundles.length ? (
            <div className="mt-3 space-y-3">
              {p.bundles.slice(0, 4).map((b, i) => (
                <div
                  key={(b.id || b.name || "bundle") + i}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-3"
                >
                  <div className="h-12 w-12 overflow-hidden rounded-xl bg-white border border-slate-100">
                    {b.image ? (
                      <img
                        src={b.image}
                        alt={b.name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {b.name || "Bundle item"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {formatMoney(b.discountedPrice ?? b.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : isBundle ? (
            <p className="mt-2 text-[11px] text-gray-600">
              This is a bundle product. Bundle items will appear here when the
              API provides details.
            </p>
          ) : (
            <p className="mt-2 text-[11px] text-gray-600">
              No bundles available for this product.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductMetaPanels;
