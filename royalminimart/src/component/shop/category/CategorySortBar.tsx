import React from "react";
import type { SortKey } from "../../../pages/shop/category.types";

type Props = {
  sortBy: SortKey;
  onChange: (v: SortKey) => void;
};

export const CategorySortBar: React.FC<Props> = ({ sortBy, onChange }) => {
  return (
    <div className="ml-auto flex items-center gap-3">
      <div className="text-sm text-slate-500">Sort by</div>
      <select
        className="rounded-full border border-rose-100 bg-white/95 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm focus:outline-none"
        value={sortBy}
        onChange={(e) => onChange(e.target.value as SortKey)}
      >
        <option value="recommended">Recommended</option>
        <option value="price_low">Price: Low to High</option>
        <option value="price_high">Price: High to Low</option>
        <option value="best_rated">Best rated</option>
        <option value="newest">Newest</option>
      </select>
    </div>
  );
};
