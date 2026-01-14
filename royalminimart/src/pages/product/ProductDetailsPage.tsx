// src/pages/product/ProductDetailsPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { API_BASE_URL } from "../home/Home.utils";
import Header from "../../component/home/Header"; // ✅ reuse existing header

import type { ApiResponse, ProductDetailsApi, Thumb } from "./product.types";
import { clamp, normalizeReviews } from "./product.utils";

import ProductGallery from "../../component/product/ProductGallery";
import ProductInfoPanel from "../../component/product/ProductInfoPanel";
import ProductMetaPanels from "../../component/product/ProductMetaPanels";
import YouMayAlsoLike from "../../component/product/YouMayAlsoLike";
import CustomerReviews from "../../component/product/CustomerReviews";

const ProductDetailsPage: React.FC = () => {
  const params = useParams<{
    slug?: string;
    productSlug?: string;
    id?: string;
    productId?: string;
  }>();

  const key =
    params.slug || params.productSlug || params.id || params.productId;

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [p, setP] = useState<ProductDetailsApi | null>(null);

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);

  const DETAILS_URL = `${API_BASE_URL}/api/products/${key ?? ""}`;

  useEffect(() => {
    let alive = true;

    async function run() {
      try {
        setLoading(true);
        setErr(null);

        if (!key) {
          setErr("Missing product id/slug in route.");
          setLoading(false);
          return;
        }

        const res = await fetch(DETAILS_URL, { credentials: "include" });
        if (!res.ok) throw new Error("Failed to load product details");

        const json: ApiResponse = await res.json();
        if (!json.success || !json.data)
          throw new Error("Invalid product response");

        if (!alive) return;
        setP(json.data);
        setActiveImg(0);
        setQty(1);
        setActiveVariantIdx(0);
      } catch (e: unknown) {
        if (!alive) return;
        const msg = e instanceof Error ? e.message : "Unable to load product.";
        setErr(msg);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    run();
    return () => {
      alive = false;
    };
  }, [DETAILS_URL, key]);

  const thumbs = useMemo(() => {
    const list: Thumb[] = [];
    if (p?.productMainImage)
      list.push({ url: p.productMainImage, altText: p.productName });
    if (Array.isArray(p?.productThumbnailImages)) {
      const sorted = [...p.productThumbnailImages].sort(
        (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
      );
      for (const t of sorted) {
        if (t?.url && !list.some((x) => x.url === t.url)) list.push(t);
      }
    }
    return list;
  }, [p]);

  const hasDiscount =
    typeof p?.productDiscountedPrice === "number" &&
    typeof p?.productPrice === "number" &&
    (p.productDiscountedPrice ?? 0) < (p.productPrice ?? 0);

  const priceNow = hasDiscount ? p?.productDiscountedPrice : p?.productPrice;
  const priceOld = hasDiscount ? p?.productPrice : undefined;

  const discountLabel = useMemo(() => {
    if (!p) return null;
    if (!hasDiscount) return null;
    if (
      p.productDiscountType === "percentage" &&
      typeof p.productDiscount === "number"
    ) {
      return `${Math.round(p.productDiscount)}%`;
    }
    if (typeof p.productDiscountAmount === "number") {
      return `${p.productDiscountAmount.toFixed(2)} OFF`;
    }
    return "OFFER";
  }, [p, hasDiscount]);

  const tags = Array.isArray(p?.productTags) ? p.productTags : [];
  const isBundle = tags.some((t) => t.toLowerCase().includes("bundle"));
  const variants = Array.isArray(p?.variants) ? p.variants : [];

  const apiReviews = useMemo(() => normalizeReviews(p?.reviews), [p?.reviews]);

  const avgFromApi =
    typeof p?.reviewStats?.averageRating === "number"
      ? p.reviewStats.averageRating
      : undefined;

  const totalFromApi =
    typeof p?.reviewStats?.totalReviews === "number"
      ? p.reviewStats.totalReviews
      : undefined;

  const computedAvg =
    apiReviews.length > 0
      ? apiReviews.reduce((s, r) => s + r.rating, 0) / apiReviews.length
      : 0;

  const overallRating = clamp(
    avgFromApi ?? p?.productRating ?? computedAvg ?? 0,
    0,
    5
  );

  const totalReviews = Math.max(
    0,
    totalFromApi ?? p?.productReviews ?? apiReviews.length ?? 0
  );

  const ratingDistribution = p?.reviewStats?.ratingDistribution;

  const badge = p?.isTopDeal
    ? "BEST SELLER"
    : p?.isTopFeatured
    ? "FEATURED"
    : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-rose-50 to-rose-200">
      {/* ✅ Reuse existing header */}
      <Header />

      <main className="mx-auto mt-6 mb-12 max-w-[1480px] px-4">
        <div className="rounded-[32px] bg-white/95 p-6 shadow-[0_22px_70px_rgba(0,0,0,0.12)] lg:p-8">
          {/* Breadcrumb */}
          <div className="mb-5 border-b border-rose-50 pb-3">
            <nav className="text-[11px] text-gray-500">
              <Link to="/" className="hover:text-rose-700">
                Home
              </Link>{" "}
              /{" "}
              <span className="text-rose-700 font-medium">
                {p?.productName || "Product"}
              </span>
            </nav>
          </div>

          {loading ? (
            <div className="py-12 text-center text-sm text-gray-600">
              Loading product…
            </div>
          ) : err ? (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-rose-900">
                Unable to load product
              </p>
              <p className="mt-1 text-xs text-gray-600">{err}</p>
            </div>
          ) : !p ? null : (
            <>
              <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <ProductGallery
                  thumbs={thumbs}
                  activeImg={activeImg}
                  setActiveImg={setActiveImg}
                  badge={badge}
                  productName={p.productName}
                />

                <ProductInfoPanel
                  categoryName={p.categoryName}
                  subCategoryName={p.subCategoryName}
                  productName={p.productName}
                  overallRating={overallRating}
                  totalReviews={totalReviews}
                  priceNow={priceNow}
                  priceOld={priceOld}
                  discountLabel={discountLabel}
                  productDescription={p.productDescription}
                  variants={variants}
                  activeVariantIdx={activeVariantIdx}
                  setActiveVariantIdx={setActiveVariantIdx}
                  qty={qty}
                  setQty={setQty}
                />
              </section>

              <ProductMetaPanels p={p} isBundle={isBundle} />

              <YouMayAlsoLike show={isBundle} />

              <CustomerReviews
                overallRating={overallRating || 0}
                totalReviews={totalReviews}
                totalAvailable={apiReviews.length}
                reviews={apiReviews}
                ratingDistribution={ratingDistribution}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProductDetailsPage;
