// src/api/homeApi.ts

export type Photo = {
    url: string;
    altText: string;
    caption: string;
    isPrimary: boolean;
    displayOrder: number;
    uploadedAt: string;
    _id: string;
};

export type Subcategory = {
    _id: string;
    name: string;
    slug: string;
    categoryId: string;
    description: string;
    displayOrder: number;
    photos: Photo[];
    imageUrl: string | null;
};

export type Category = {
    _id: string;
    name: string;
    slug: string;
    displayOrder: number;
    photos: Photo[];
    imageUrl: string | null;
};

export type Product = {
    _id: string;
    name: string;
    slug: string;
    price: number;
    discount: number;
    discountType: "percentage" | "amount" | string;
    categoryId: {
        _id: string;
        name: string;
        slug: string;
    };
    subCategoryId: {
        _id: string;
        name: string;
        slug: string;
    };
    rating: number;
    reviews: number;
    isTopDeal?: boolean;
    isTopFeatured?: boolean;
    discountedPrice: number;
    discountAmount: number;
    imageUrl: string;
};

// Nested map: categoryId -> { categoryName, subcategories: subcatId -> { subcategoryName, products[] } }
export type NestedCategoryProductMap = {
    [categoryId: string]: {
        categoryName: string;
        subcategories: {
            [subCategoryId: string]: {
                subcategoryName: string;
                products: Product[];
            };
        };
    };
};

export type HomeData = {
    subcategories: {
        grocery: Subcategory[];
        liquor: Subcategory[];
    };
    categories: {
        grocery: Category[];
        liquor: Category[];
    };
    topDeals: {
        grocery: NestedCategoryProductMap;
        liquor: NestedCategoryProductMap;
    };
    topFeatured: {
        grocery: NestedCategoryProductMap;
        liquor: NestedCategoryProductMap;
    };
};

export type HomeResponse = {
    success: boolean;
    data: HomeData;
};

const BASE_URL = "http://localhost:5000";

export async function fetchHomePageData(): Promise<HomeData> {

    const res = await fetch(`${BASE_URL}/api/home`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!res.ok) {
        throw new Error(`Failed to fetch home data: ${res.status} ${res.statusText}`);
    }

    const json = (await res.json()) as HomeResponse;

    if (!json.success) {
        throw new Error("API responded with success=false");
    }

    return json.data;
}
