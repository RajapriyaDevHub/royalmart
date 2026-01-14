import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ApiProduct, CategoryQuery } from "./category.types";
import { fetchCategoryProducts } from "./category.api";

type State = {
    items: ApiProduct[];
    highlights: Array<ApiProduct & { _tag?: "FEATURED" | "TOP" | "NEW" }>;
    loading: boolean;
    loadingMore: boolean;
    error?: string;
    page: number;
    limit: number;
    totalPages: number;
    totalItems: number;
};

export function useCategoryProducts(query: CategoryQuery) {
    const [state, setState] = useState<State>({
        items: [],
        highlights: [],
        loading: true,
        loadingMore: false,
        page: query.page ?? 1,
        limit: query.limit ?? 20,
        totalPages: 1,
        totalItems: 0,
    });

    const key = useMemo(() => {
        return JSON.stringify({
            categoryId: query.categoryId,
            subCategoryId: query.subCategoryId,
            minPrice: query.minPrice,
            maxPrice: query.maxPrice,
            sortBy: query.sortBy,
            limit: query.limit ?? 20,
        });
    }, [
        query.categoryId,
        query.subCategoryId,
        query.minPrice,
        query.maxPrice,
        query.sortBy,
        query.limit,
    ]);

    const abortRef = useRef<AbortController | null>(null);

    const loadPage = useCallback(
        async (page: number, mode: "RESET" | "APPEND") => {
            abortRef.current?.abort();
            const ac = new AbortController();
            abortRef.current = ac;

            setState((s) => ({
                ...s,
                error: undefined,
                loading: mode === "RESET",
                loadingMore: mode === "APPEND",
            }));

            try {
                const { products, highlights, pageInfo } = await fetchCategoryProducts(
                    { ...query, page, limit: query.limit ?? 20 },
                    ac.signal
                );

                setState((s) => ({
                    ...s,
                    items: mode === "RESET" ? products : [...s.items, ...products],
                    highlights: mode === "RESET" ? highlights : s.highlights, // keep first-page highlights
                    loading: false,
                    loadingMore: false,
                    page: pageInfo.page,
                    limit: pageInfo.limit,
                    totalPages: pageInfo.totalPages,
                    totalItems: pageInfo.totalItems,
                }));
            } catch (e) {
                if ((e as Error).name === "AbortError") return;
                setState((s) => ({
                    ...s,
                    loading: false,
                    loadingMore: false,
                    error: (e as Error).message ?? "Failed to load products",
                }));
            }
        },
        [query]
    );

    // Reset fetch when filters/sort/category changes
    useEffect(() => {
        loadPage(1, "RESET");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    const hasMore = state.page < state.totalPages;

    const loadMore = useCallback(() => {
        if (state.loading || state.loadingMore) return;
        if (!hasMore) return;
        loadPage(state.page + 1, "APPEND");
    }, [hasMore, loadPage, state.loading, state.loadingMore, state.page]);

    return { ...state, hasMore, loadMore };
}
