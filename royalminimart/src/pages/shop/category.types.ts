// src/pages/shop/category.types.ts

export type DashboardSubcategory = {
    subCategoryId: string;
    name: string;
    image?: string;
};

export type DashboardPriceRange = {
    label: string;
    min: number;
    max: number;
};

export type DashboardCategoryItem = {
    categoryId: string;
    name: string;
    image?: string;
    subcategories?: DashboardSubcategory[];
    priceRanges?: DashboardPriceRange[];
};

export type DashboardCategoryGroup = {
    productType?: string; // "grocery" | "liquor" | etc (based on your API)
    items: DashboardCategoryItem[];
};

export type DashboardResponse = {
    success?: boolean;
    data?: {
        categories?: DashboardCategoryGroup[];
    };
    message?: string;
};

// -------------------- CATEGORY PRODUCTS API (Swagger-aligned) --------------------

export type SortKey =
    | "recommended"
    | "newest"
    | "price_low"
    | "price_high"
    | "best_rated";

export type CategoryQuery = {
    categoryId: string;
    subCategoryId?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: SortKey;
    page?: number;
    limit?: number; // default 20
};

export type ApiProductThumbnail = {
    url: string;
    altText?: string;
    displayOrder?: number;
};

export type ApiProduct = {
    productId: string;
    productName: string;
    productSlug: string;
    productDescription?: string;

    productPrice: number;
    productDiscount?: number;
    productDiscountType?: string; // "percentage" etc
    productDiscountedPrice?: number;
    productDiscountAmount?: number;

    productMainImage?: string;
    productThumbnailImages?: ApiProductThumbnail[];

    productRating?: number;
    productReviews?: number;

    productTags?: string[];

    isTopDeal?: boolean;
    isTopFeatured?: boolean;

    categoryId: string;
    categoryName?: string;
    categorySlug?: string;

    subCategoryId?: string | null;
    subCategoryName?: string;
    subCategorySlug?: string;
};

export type PaginationInfo = {
    page: number;
    limit: number;
    total: number;
    pages: number;
};

export type CategoryFiltersInfo = {
    categoryId: string;
    subCategoryId: string | null;
    priceRange: unknown; // swagger shows null; keep flexible
    sortBy?: string;
};

export type CategoryProductsResponse = {
    success?: boolean;
    data?: ApiProduct[]; // ✅ IMPORTANT: array in Swagger
    topDeals?: ApiProduct[];
    topFeatured?: ApiProduct[];
    newArrivals?: ApiProduct[];
    pagination?: PaginationInfo;
    filters?: CategoryFiltersInfo;
    message?: string;
};
