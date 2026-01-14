// src/pages/shop/category.api.ts

import type {
    ApiProduct,
    CategoryProductsResponse,
    CategoryQuery,
    DashboardCategoryGroup,
    DashboardResponse,
} from "./category.types";

function isRecord(v: unknown): v is Record<string, unknown> {
    return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isApiProductArray(v: unknown): v is ApiProduct[] {
    return Array.isArray(v);
}

function safeNumber(v: unknown, fallback: number): number {
    return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

const API_BASE_URL =
    (import.meta.env.VITE_API_BASE_URL &&
        String(import.meta.env.VITE_API_BASE_URL).trim()) ||
    "http://localhost:5000";

// Change this if your dashboard endpoint differs
const DASHBOARD_ENDPOINT = `${API_BASE_URL}/api/dashboard`;

export async function fetchDashboardCategories(
    signal?: AbortSignal
): Promise<DashboardCategoryGroup[]> {
    const res = await fetch(DASHBOARD_ENDPOINT, { method: "GET", signal });

    if (!res.ok) throw new Error(`Dashboard API failed: ${res.status}`);

    const json: unknown = await res.json();

    if (!isRecord(json)) return [];

    const typed = json as DashboardResponse;
    const groups = typed.data?.categories;

    return Array.isArray(groups) ? groups : [];
}

function mapSortToApi(sortBy?: CategoryQuery["sortBy"]) {
    // Adjust these ONLY if your backend expects different values
    switch (sortBy) {
        case "recommended":
            return "recommended";
        case "newest":
            return "newest";
        case "price_low":
            // If your backend expects price_asc, change it here
            return "price_asc";
        case "price_high":
            // If your backend expects price_desc, change it here
            return "price_desc";
        case "best_rated":
            return "best_rated";
        default:
            return undefined;
    }
}

export async function fetchCategoryProducts(
    q: CategoryQuery,
    signal?: AbortSignal
): Promise<{
    products: ApiProduct[];
    highlights: Array<ApiProduct & { _tag?: "FEATURED" | "TOP" | "NEW" }>;
    pageInfo: { page: number; limit: number; totalPages: number; totalItems: number };
}> {
    const params = new URLSearchParams();

    if (q.subCategoryId) params.set("subCategoryId", q.subCategoryId);
    if (typeof q.minPrice === "number") params.set("minPrice", String(q.minPrice));
    if (typeof q.maxPrice === "number") params.set("maxPrice", String(q.maxPrice));

    const apiSort = mapSortToApi(q.sortBy);
    if (apiSort) params.set("sortBy", apiSort);

    params.set("page", String(q.page ?? 1));
    params.set("limit", String(q.limit ?? 20));

    const url = `${API_BASE_URL}/api/products/category/${q.categoryId}?${params.toString()}`;

    const res = await fetch(url, { method: "GET", signal });

    if (!res.ok) {
        // try to read backend message (optional)
        let extra = "";
        try {
            const text = await res.text();
            extra = text ? ` - ${text.slice(0, 200)}` : "";
        } catch {
            // ignore
        }
        throw new Error(`Category API failed: ${res.status}${extra}`);
    }

    const json: unknown = await res.json();

    // Swagger-aligned parsing
    const parsed: CategoryProductsResponse = isRecord(json)
        ? (json as CategoryProductsResponse)
        : {};

    const products = isApiProductArray(parsed.data) ? parsed.data : [];

    const featuredRaw = isApiProductArray(parsed.topFeatured) ? parsed.topFeatured : [];
    const topRaw = isApiProductArray(parsed.topDeals) ? parsed.topDeals : [];
    const newRaw = isApiProductArray(parsed.newArrivals) ? parsed.newArrivals : [];

    const highlights: Array<ApiProduct & { _tag?: "FEATURED" | "TOP" | "NEW" }> = [
        ...featuredRaw.map((p) => ({ ...p, _tag: "FEATURED" as const })),
        ...topRaw.map((p) => ({ ...p, _tag: "TOP" as const })),
        ...newRaw.map((p) => ({ ...p, _tag: "NEW" as const })),
    ];

    const p = parsed.pagination;
    const pageInfo = {
        page: safeNumber(p?.page, 1),
        limit: safeNumber(p?.limit, q.limit ?? 20),
        totalPages: safeNumber(p?.pages, 1),
        totalItems: safeNumber(p?.total, 0),
    };

    return { products, highlights, pageInfo };
}
