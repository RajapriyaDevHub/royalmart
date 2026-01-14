import { useNavigate } from "react-router-dom";
import React from "react";
import type {
  TopDealsByType,
  TopDealListItem,
} from "../../pages/home/Home.types";
import { formatPrice } from "../../pages/home/Home.utils";

type Props = {
  topDealsByType: TopDealsByType;
};

function TopProductsCard({
  title,
  items,
}: {
  title: string;
  items: TopDealListItem[];
}) {
  const navigate = useNavigate();

  const handleNavigate = (id: string) => {
    navigate(`/product/${id}`);
  };

  if (!items.length) return null;

  return (
    <div className="rounded-3xl bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
      {/* ✅ Title centered + removed View all */}
      <div className="px-5 py-4 bg-gradient-to-b from-slate-50 to-white">
        <h3 className="text-sm font-semibold text-slate-900 text-center">
          {title}
        </h3>
      </div>

      {/* ✅ vertical scroll + show ALL products */}
      <div className="max-h-[360px] overflow-y-auto">
        {items.map((p) => (
          <div
            key={p.id}
            onClick={() => handleNavigate(p.id)}
            className="flex items-center gap-3 px-5 py-3 border-t border-slate-100"
          >
            <div className="h-12 w-12 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center">
              {p.imageUrl ? (
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-full w-full object-contain"
                />
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <p
                className="text-sm font-semibold text-slate-900 truncate"
                title={p.name}
              >
                {p.name}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {p.categoryName} • {p.subCategoryName}
              </p>
            </div>

            <div className="text-sm font-semibold text-emerald-700">
              {formatPrice(p.discountedPrice || p.price)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const TopProducts: React.FC<Props> = ({ topDealsByType }) => {
  return (
    <div className="space-y-5">
      <TopProductsCard
        title="Top Products - Grocery"
        items={topDealsByType.grocery}
      />
      <TopProductsCard
        title="Top Products - Liquor"
        items={topDealsByType.liquor}
      />
    </div>
  );
};

export default TopProducts;
