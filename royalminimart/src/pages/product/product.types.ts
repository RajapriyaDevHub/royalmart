// src/pages/product/product.types.ts

export type Thumb = { url: string; altText?: string; displayOrder?: number };

export type ProductReviewApi = {
    id?: string;
    _id?: string;
    reviewId?: string;

    userName?: string;
    name?: string;
    user?: { name?: string };

    rating?: number;
    stars?: number;

    title?: string;
    comment?: string;
    reviewText?: string;
    text?: string;
    message?: string;

    verified?: boolean;
    isVerifiedBuyer?: boolean;

    createdAt?: string;
    updatedAt?: string;

    images?: Array<{ url?: string } | string>;
    mediaUrl?: string;
};

export type ProductDetailsApi = {
    productId: string;
    productName: string;
    productSlug?: string;
    productDescription?: string;

    productPrice?: number;
    productDiscount?: number;
    productDiscountType?: "percentage" | "amount" | string;
    productDiscountedPrice?: number;
    productDiscountAmount?: number;

    productMainImage?: string;
    productThumbnailImages?: Thumb[];

    productRating?: number;
    productReviews?: number;

    productTags?: string[];

    isTopDeal?: boolean;
    isTopFeatured?: boolean;

    categoryName?: string;
    categorySlug?: string;

    subCategoryName?: string;
    subCategorySlug?: string;

    variants?: unknown[];
    reviews?: ProductReviewApi[];

    reviewStats?: {
        totalReviews?: number;
        averageRating?: number;
        ratingDistribution?: Record<string, number>;
    };

    // optional future API
    bundles?: Array<{
        id?: string;
        name?: string;
        image?: string;
        price?: number;
        discountedPrice?: number;
        badge?: string;
        rating?: number;
        reviews?: number;
    }>;
};

export type ApiResponse = { success: boolean; data: ProductDetailsApi };

// Dummy (for now) - used for bundle carousel (API later)
export type RelatedProduct = {
    id: string;
    name: string;
    brand?: string;
    image: string;
    price: number;
    oldPrice?: number;
    badge?: "NEW" | "LIMITED OFFER" | "BEST SELLER";
    rating?: number;
    reviews?: number;
};

export type ReviewItem = {
    id: string;
    user: string;
    verified?: boolean;
    rating: number;
    dateLabel: string;
    title?: string;
    text: string;
    hasMedia?: boolean;
    mediaUrl?: string;
};
