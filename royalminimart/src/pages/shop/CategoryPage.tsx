import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Header from "../../component/home/Header";

import type {
  DashboardCategoryGroup,
  DashboardCategoryItem,
  DashboardPriceRange,
  SortKey,
} from "./category.types";
import { fetchDashboardCategories } from "./category.api";
import { useCategoryProducts } from "./useCategoryProducts";

import { CategoryFiltersSidebar } from "../../component/shop/category/CategoryFiltersSidebar";
import { CategorySubcategoryPills } from "../../component/shop/category/CategorySubcategoryPills";
import { CategorySortBar } from "../../component/shop/category/CategorySortBar";
import { CategoryHighlightsRow } from "../../component/shop/category/CategoryHighlightsRow";
import { CategoryProductsGrid } from "../../component/shop/category/CategoryProductsGrid";

type NavState = {
  dashboardGroups?: DashboardCategoryGroup[];
};

type InnerProps = {
  categoryId: string;
  subcategories: { subCategoryId: string; name: string }[];
  priceRanges: DashboardPriceRange[];
  onProductClick: (productId: string) => void;
};

function CategoryPageInner({
  categoryId,
  subcategories,
  priceRanges,
  onProductClick,
}: InnerProps) {
  // ✅ Local UI state (will reset automatically when this component remounts)
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState<
    string | undefined
  >(undefined);
  const [selectedPriceRange, setSelectedPriceRange] = useState<
    DashboardPriceRange | undefined
  >(undefined);
  const [sortBy, setSortBy] = useState<SortKey>("newest");

  const pills = useMemo(() => {
    return [
      { id: undefined as string | undefined, label: "All" },
      ...subcategories.map((s) => ({ id: s.subCategoryId, label: s.name })),
    ];
  }, [subcategories]);

  const { items, highlights, loading, loadingMore, error, hasMore, loadMore } =
    useCategoryProducts({
      categoryId,
      subCategoryId: selectedSubCategoryId,
      minPrice: selectedPriceRange?.min,
      maxPrice: selectedPriceRange?.max,
      sortBy,
      limit: 20,
    });

  const handleClear = () => {
    setSelectedSubCategoryId(undefined);
    setSelectedPriceRange(undefined);
  };

  // infinite scroll sentinel
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries[0]?.isIntersecting;
        if (!hit) return;

        // ✅ guard to prevent repeated calls
        if (loading || loadingMore || !hasMore) return;
        loadMore();
      },
      { rootMargin: "600px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMore, hasMore, loading, loadingMore]);

  return (
    <>
      {/* Top row: pills + sort */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex-1">
          <CategorySubcategoryPills
            pills={pills}
            activeId={selectedSubCategoryId}
            onChange={(id) => setSelectedSubCategoryId(id)}
          />
        </div>

        <CategorySortBar sortBy={sortBy} onChange={setSortBy} />
      </div>

      {/* Layout */}
      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        {/* Left filters */}
        <CategoryFiltersSidebar
          subcategories={subcategories}
          priceRanges={priceRanges}
          selectedSubCategoryId={selectedSubCategoryId}
          selectedPriceLabel={selectedPriceRange?.label}
          onSubcategoryChange={setSelectedSubCategoryId}
          onPriceChange={setSelectedPriceRange}
          onClear={handleClear}
        />

        {/* Right content */}
        <div className="flex-1">
          {/* Highlights = featured + top + new (merged) */}
          <CategoryHighlightsRow
            title="Featured for you"
            products={highlights}
            onProductClick={onProductClick}
          />

          <div className="mt-10 rounded-3xl border border-rose-100 bg-white/70 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-lg font-extrabold text-slate-900">
                All products
              </div>
              <div className="text-sm text-slate-500">
                {items.length ? `${items.length} items` : ""}
              </div>
            </div>

            {error ? (
              <div className="mt-6 rounded-2xl border border-rose-100 bg-white p-4 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            {loading ? (
              <div className="mt-6 text-sm text-slate-500">Loading...</div>
            ) : (
              <div className="mt-6">
                <CategoryProductsGrid
                  products={items}
                  onProductClick={onProductClick}
                />
              </div>
            )}

            {/* sentinel */}
            <div ref={sentinelRef} />

            {loadingMore ? (
              <div className="mt-6 text-sm text-slate-500">Loading more...</div>
            ) : null}

            {!loading && !loadingMore && !hasMore ? (
              <div className="mt-6 text-sm text-slate-500">
                You’ve reached the end.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

export default function CategoryPage() {
  const { categoryId = "" } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const navState = (location.state ?? {}) as NavState;

  const [dashboardGroups, setDashboardGroups] = useState<
    DashboardCategoryGroup[]
  >(navState.dashboardGroups ?? []);

  // if dashboard not passed, fetch it
  useEffect(() => {
    if (dashboardGroups.length) return;

    const ac = new AbortController();
    fetchDashboardCategories(ac.signal)
      .then(setDashboardGroups)
      .catch(() => {
        // keep empty; page will still render with products list
      });

    return () => ac.abort();
  }, [dashboardGroups.length]);

  const flatCategories: DashboardCategoryItem[] = useMemo(() => {
    const all: DashboardCategoryItem[] = [];
    for (const g of dashboardGroups) {
      if (Array.isArray(g.items)) all.push(...g.items);
    }
    return all;
  }, [dashboardGroups]);

  const selectedCategory = useMemo(() => {
    return flatCategories.find((c) => c.categoryId === categoryId);
  }, [flatCategories, categoryId]);

  const subcategories = selectedCategory?.subcategories ?? [];
  const priceRanges = selectedCategory?.priceRanges ?? [];

  const goProduct = useCallback(
    (productId: string) => {
      if (!productId) return;
      navigate(`/product/${productId}`);
    },
    [navigate]
  );

  const pageTitle = selectedCategory?.name ?? "Category";
  const pageDesc =
    pageTitle === "Grocery"
      ? "Fresh produce, pantry staples and everyday essentials – curated for your grocery basket."
      : "Explore products curated for you.";

  return (
    <div className="min-h-screen bg-rose-50/40">
      <Header />

      <div className="mx-auto w-full max-w-[1400px] px-6 pb-16">
        {/* Title */}
        <div className="pt-10">
          <div className="text-4xl font-extrabold text-rose-900">
            {pageTitle}
          </div>
          <div className="mt-2 text-slate-600">{pageDesc}</div>
        </div>

        {/* ✅ Keyed child: resets filters/sort when categoryId changes (no setState-in-effect) */}
        <CategoryPageInner
          key={categoryId}
          categoryId={categoryId}
          subcategories={subcategories}
          priceRanges={priceRanges}
          onProductClick={goProduct}
        />
      </div>
    </div>
  );
}
