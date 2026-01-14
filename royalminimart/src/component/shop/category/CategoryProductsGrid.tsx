import React from "react";
import { ProductCardTile } from "./ProductCardTile";

type Props = {
  products: Array<Record<string, unknown>>;
  onProductClick: (productId: string) => void;
};

function getString(v: unknown) {
  return typeof v === "string" ? v : "";
}
function getNumber(v: unknown) {
  return typeof v === "number" ? v : undefined;
}

export const CategoryProductsGrid: React.FC<Props> = ({
  products,
  onProductClick,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {products.map((p, idx) => {
        const id =
          getString(p.productId) ||
          getString(p._id) ||
          getString(p.id) ||
          `${idx}`;
        const name =
          getString(p.name) ||
          getString(p.productName) ||
          getString(p.title) ||
          "Product";
        const subtitle =
          getString(p.subtitle) ||
          getString(p.description) ||
          getString(p.unitLabel);

        const imageUrl =
          getString(p.image) ||
          getString(p.imageUrl) ||
          getString(p.thumbnail) ||
          (Array.isArray(p.images) && typeof p.images[0] === "string"
            ? (p.images[0] as string)
            : "");

        const priceNum = getNumber(p.price) ?? getNumber(p.currentPrice);
        const priceStr =
          typeof priceNum === "number"
            ? `$${priceNum.toFixed(2)}`
            : getString(p.priceLabel) || "$0.00";

        const rating = getNumber(p.rating) ?? getNumber(p.avgRating);

        const tag = getString(p.tag) || "";

        return (
          <div key={id} className="w-full">
            <ProductCardTile
              title={name}
              subtitle={subtitle}
              price={priceStr}
              rating={rating}
              imageUrl={imageUrl}
              tag={tag || undefined}
              onClick={() => onProductClick(id)}
            />
          </div>
        );
      })}
    </div>
  );
};
