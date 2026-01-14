// src/pages/home/Home.types.ts

export type HomeSubCategory = {
    subCategoryId: string;
    subCategoryName: string;
    subCategorySlug: string;
    subCategoryImageUrl?: string;
    subCategoryDescription?: string;
    displayOrder?: number;
};

export type HomePriceRange = {
    label: string;
    min: number;
    max?: number;
    productCount?: number;
};

export type HomeCategoryItem = {
    categoryId: string;
    categoryName: string;
    categorySlug: string;
    categoryImageUrl?: string;
    displayOrder?: number;
    subcategories?: HomeSubCategory[];
    priceRanges?: HomePriceRange[];
    // added by FE flattening:
    productType?: string;
};

export type HomeCategoryGroup = {
    productType: string;
    items: HomeCategoryItem[];
};

// Product from /api/home -> newProducts AND topFeatured
export type HomeProductApi = {
    productId?: string;
    productName?: string;
    productSlug?: string;
    productPrice?: number | string;
    productDiscount?: number | string;
    productDiscountType?: string;
    productDiscountedPrice?: number | string;
    productDiscountAmount?: number | string;
    productMainImage?: string;
    productThumbnailImages?: Array<{ url: string; altText?: string; displayOrder?: number }> | string[];
    categoryId?: string;
    categoryName?: string;
    categorySlug?: string;
    subCategoryId?: string;
    subCategoryName?: string;
    subCategorySlug?: string;
};

export type TopFeaturedSubcategoryApi = {
    subcategoryName: string;
    products: HomeProductApi[];
};

export type TopFeaturedCategoryApi = {
    categoryName: string;
    subcategories: {
        [subCategoryId: string]: TopFeaturedSubcategoryApi;
    };
};

export type TopFeaturedGroupApi = {
    productType: string; // "grocery" | "liquor"
    items: {
        [categoryId: string]: TopFeaturedCategoryApi;
    };
};

// UI product type used in cards
export type Product = {
    id?: string;
    name: string;
    price: string;
    oldPrice?: string;
    img?: string;
    category?: string;
    isDrink?: boolean;
    discount?: number;
};
// src/pages/home/Home.types.ts

export type ProductType = "grocery" | "liquor";

export type TopDealsApiProduct = {
    productId: string;
    productName: string;
    productSlug: string;

    productPrice: number;
    productDiscount: number;
    productDiscountType: string;
    productDiscountedPrice: number;
    productDiscountAmount: number;

    productMainImage?: string;

    categoryId: string;
    categoryName: string;
    categorySlug: string;

    subCategoryId: string;
    subCategoryName: string;
    subCategorySlug: string;
};

export type TopDealsApiSubcategory = {
    subcategoryName: string;
    products: TopDealsApiProduct[];
};

export type TopDealsApiCategory = {
    categoryName: string;
    subcategories: Record<string, TopDealsApiSubcategory>;
};

export type TopDealsApiGroup = {
    productType: ProductType;
    items: Record<string, TopDealsApiCategory>;
};

// ✅ UI list used by TopProducts component
export type TopDealListItem = {
    id: string;
    name: string;
    slug: string;
    imageUrl?: string;
    categoryName: string;
    subCategoryName: string;
    price: number;
    discountedPrice: number;
};

export type TopDealsByType = Record<ProductType, TopDealListItem[]>;

// src/pages/home/Home.types.ts

export type HomeApiResponse = {
    success: boolean;
    data: {
        categories: HomeCategoryGroup[];

        // your API uses newProducts (not newProductts)
        newProducts?: HomeProductApi[];

        topFeatured?: TopFeaturedGroupApi[];

        hotThisWeek?: HomeProductApi;
        dealOfTheDay?: HomeProductApi;

        // ✅ now typed correctly (no unknown, no any)
        topDeals?: TopDealsApiGroup[];
    };
    timestamp?: string;
};

