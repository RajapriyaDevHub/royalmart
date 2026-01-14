// src/pages/home/Home.utils.ts
import type { HomeProductApi, Product, TopFeaturedGroupApi } from "./Home.types";

import heroGrocery from "../../assets/home-hero-grocery.png";
import heroDrinks from "../../assets/home-hero-drinks.png";
import heroBeans from "../../assets/home-hero-beans.png";

import topProduct1 from "../../assets/deal-of-the-day.png";
import topProduct2 from "../../assets/deal-of-the-day.png";
import topProduct3 from "../../assets/deal-of-the-day.png";
import topProduct4 from "../../assets/deal-of-the-day.png";

export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// very rough classifier to separate “drinks” from groceries
const LIQUOR_CATEGORY_NAMES = new Set([
    "beer",
    "wine",
    "spirits",
    "liqueur",
    "liquor",
    "beverages",
    "drinks",
]);

export const fallbackTopImages = [topProduct1, topProduct2, topProduct3, topProduct4];

export const formatPrice = (value: unknown): string => {
    if (value === null || value === undefined) return "";
    if (typeof value === "number") return `$${value}`;
    return String(value);
};

export const mapApiProductToUi = (api: HomeProductApi): Product => {
    const rawPrice = api.productDiscountedPrice ?? api.productPrice;

    const rawOldPrice =
        api.productDiscountedPrice &&
            api.productPrice &&
            api.productDiscountedPrice !== api.productPrice
            ? api.productPrice
            : undefined;

    const categoryName = (api.categoryName || "").toString().trim();
    const lowerCategory = categoryName.toLowerCase();

    const isDrink =
        LIQUOR_CATEGORY_NAMES.has(lowerCategory) ||
        ["beer", "wine", "vodka", "whisky", "whiskey", "rum", "gin", "spirit"].some((t) =>
            lowerCategory.includes(t)
        );

    const discountNumber =
        typeof api.productDiscountAmount === "number"
            ? api.productDiscountAmount
            : typeof api.productDiscountAmount === "string"
                ? Number(api.productDiscountAmount) || 0
                : 0;

    // productThumbnailImages can be array of objects (API) OR string[]
    const thumb0 =
        Array.isArray(api.productThumbnailImages) && api.productThumbnailImages.length
            ? typeof api.productThumbnailImages[0] === "string"
                ? api.productThumbnailImages[0]
                : (api.productThumbnailImages[0] as { url: string }).url
            : undefined;

    return {
        id: api.productId,
        name: api.productName || "Unnamed product",
        price: rawPrice ? formatPrice(rawPrice) : "",
        oldPrice: rawOldPrice ? formatPrice(rawOldPrice) : undefined,
        img: api.productMainImage || thumb0,
        category: categoryName || undefined,
        isDrink,
        discount: discountNumber,
    };
};

export const flattenTopFeaturedForType = (
    topFeatured: TopFeaturedGroupApi[] | undefined,
    wantedType: "grocery" | "liquor"
): HomeProductApi[] => {
    if (!Array.isArray(topFeatured) || !topFeatured.length) return [];

    const group = topFeatured.find((g) => g.productType.toLowerCase().trim() === wantedType);
    if (!group) return [];

    const categoryObjs = Object.values(group.items ?? {});
    return categoryObjs.flatMap((cat) =>
        Object.values(cat.subcategories ?? {}).flatMap((sub) => sub.products ?? [])
    );
};

/* ----------------------------- FALLBACK DATA ------------------------------ */

export const fallbackGroceryProducts: Product[] = [
    { name: "Oranges", price: "$16.53", oldPrice: "$20.30", img: heroBeans },
    { name: "Grapes", price: "$16.53", oldPrice: "$18.00", img: heroGrocery },
    { name: "Cabbage", price: "$16.53", oldPrice: "$18.00", img: heroBeans },
    { name: "Tomatoes", price: "$16.53", oldPrice: "$18.00", img: heroGrocery },
];

export const fallbackDrinkProducts: Product[] = [
    { name: "Signature Mocktail A", price: "$16.53", oldPrice: "$20.30", img: heroDrinks },
    { name: "Signature Mocktail B", price: "$16.53", oldPrice: "$20.30", img: heroDrinks },
    { name: "Signature Mocktail C", price: "$16.53", oldPrice: "$20.30", img: heroDrinks },
    { name: "Signature Mocktail D", price: "$16.53", oldPrice: "$20.30", img: heroDrinks },
];

export const fallbackTopProducts: Product[] = [
    { name: "Zucchini", category: "Fruits & Veg", price: "$16.53", img: topProduct1 },
    { name: "Coffee Beans", category: "Pantry", price: "$16.53", img: topProduct2 },
    { name: "Olive Oil", category: "Pantry", price: "$16.53", img: topProduct3 },
    { name: "Cheddar Cheese", category: "Dairy", price: "$16.53", img: topProduct4 },
];
import type {
    ProductType,
    TopDealsApiGroup,
    TopDealListItem,
    TopDealsByType,
    TopDealsApiProduct,
} from "./Home.types";

function mapTopDealProduct(p: TopDealsApiProduct): TopDealListItem {
    return {
        id: p.productId,
        name: p.productName,
        slug: p.productSlug,
        imageUrl: p.productMainImage,
        categoryName: p.categoryName,
        subCategoryName: p.subCategoryName,
        price: p.productPrice,
        discountedPrice: p.productDiscountedPrice,
    };
}

export function extractTopDealsByType(topDeals: TopDealsApiGroup[] | undefined): TopDealsByType {
    const out: TopDealsByType = { grocery: [], liquor: [] };
    if (!topDeals?.length) return out;

    for (const group of topDeals) {
        const type: ProductType = group.productType;
        const categories = Object.values(group.items ?? {});
        for (const cat of categories) {
            const subcats = Object.values(cat.subcategories ?? {});
            for (const sub of subcats) {
                for (const p of sub.products ?? []) {
                    out[type].push({
                        id: p.productId,
                        name: p.productName,
                        slug: p.productSlug,
                        imageUrl: p.productMainImage,
                        categoryName: p.categoryName,
                        subCategoryName: p.subCategoryName,
                        price: p.productPrice,
                        discountedPrice: p.productDiscountedPrice,
                    });
                }
            }
        }
    }

    return out;
}
