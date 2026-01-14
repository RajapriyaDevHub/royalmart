import React from "react";

type Sub = { subCategoryId: string; name: string };
type Range = { label: string; min: number; max: number };

type Props = {
  subcategories: Sub[];
  priceRanges: Range[];
  selectedSubCategoryId?: string;
  selectedPriceLabel?: string;
  onSubcategoryChange: (id?: string) => void;
  onPriceChange: (range?: Range) => void;
  onClear: () => void;
};

export const CategoryFiltersSidebar: React.FC<Props> = ({
  subcategories,
  priceRanges,
  selectedSubCategoryId,
  selectedPriceLabel,
  onSubcategoryChange,
  onPriceChange,
  onClear,
}) => {
  return (
    <aside className="w-full lg:w-[360px] shrink-0">
      <div className="rounded-3xl border border-rose-100 bg-white/95 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="text-sm font-extrabold text-slate-900">Filter by</div>
          <button
            className="text-sm font-semibold text-rose-700 hover:text-rose-900"
            onClick={onClear}
            type="button"
          >
            Clear all
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Category / Subcategory */}
          <div>
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-slate-900">
                Category
              </div>
              <span className="text-slate-400">^</span>
            </div>
            <div className="mt-3 space-y-3">
              {subcategories.map((s) => (
                <label
                  key={s.subCategoryId}
                  className="flex items-center gap-3 text-sm text-slate-700"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300"
                    checked={selectedSubCategoryId === s.subCategoryId}
                    onChange={(e) =>
                      onSubcategoryChange(
                        e.target.checked ? s.subCategoryId : undefined
                      )
                    }
                  />
                  {s.name}
                </label>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="border-t border-rose-100 pt-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-slate-900">Price</div>
              <span className="text-slate-400">^</span>
            </div>
            <div className="mt-3 space-y-3">
              {priceRanges.map((r) => (
                <label
                  key={r.label}
                  className="flex items-center gap-3 text-sm text-slate-700"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300"
                    checked={selectedPriceLabel === r.label}
                    onChange={(e) =>
                      onPriceChange(e.target.checked ? r : undefined)
                    }
                  />
                  {r.label}
                </label>
              ))}
            </div>
          </div>

          {/* (Optional placeholders to match your UI sections) */}
          <div className="border-t border-rose-100 pt-6 opacity-70">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-slate-900">
                Pack size
              </div>
              <span className="text-slate-400">^</span>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              (Hook this to API later if you add pack-size params)
            </div>
          </div>

          <div className="border-t border-rose-100 pt-6 opacity-70">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-slate-900">
                Dietary
              </div>
              <span className="text-slate-400">^</span>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              (Hook this to API later if you add dietary params)
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
