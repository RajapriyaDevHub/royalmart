import type { ProductReviewApi, ReviewItem } from "./product.types";

export function formatMoney(v?: number) {
    if (typeof v !== "number" || Number.isNaN(v)) return "";
    return `$${v.toFixed(2)}`;
}

export function clamp(n: number, a: number, b: number) {
    return Math.max(a, Math.min(b, n));
}

export function getVariantLabel(v: unknown): string {
    const x = v as Record<string, unknown> | null;
    return (
        (typeof x?.label === "string" && x.label) ||
        (typeof x?.name === "string" && x.name) ||
        (typeof x?.size === "string" && x.size) ||
        (typeof x?.packSize === "string" && x.packSize) ||
        (typeof x?.title === "string" && x.title) ||
        (typeof x?.sku === "string" && x.sku) ||
        "Option"
    );
}

export function formatRelativeDate(iso?: string): string {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (days <= 0) return "Today";
    if (days === 1) return "Yesterday";
    return `${days} days ago`;
}

export function normalizeReviews(api?: ProductReviewApi[]): ReviewItem[] {
    if (!Array.isArray(api)) return [];
    return api
        .map((r, idx) => {
            const id = String(r.reviewId || r.id || r._id || `rv_${idx}`);
            const user =
                r.userName ||
                r.name ||
                r.user?.name ||
                (r.verified || r.isVerifiedBuyer ? "Verified buyer" : "Customer");
            const ratingRaw = typeof r.rating === "number" ? r.rating : r.stars;
            const rating = clamp(Number(ratingRaw ?? 0), 0, 5);
            const text =
                r.comment || r.reviewText || r.text || r.message || "No review text.";
            const dateLabel = formatRelativeDate(r.createdAt || r.updatedAt) || "—";

            // let mediaUrl: string | undefined;
            // if (typeof r.mediaUrl === "string") mediaUrl = r.mediaUrl;
            // const imgs = r.images;
            // if (!mediaUrl && Array.isArray(imgs) && imgs.length) {
            //     const first = imgs[0] as any;
            //     mediaUrl =
            //         (typeof first === "string" && first) ||
            //         (typeof first?.url === "string" && first.url) ||
            //         undefined;
            // }

            return {
                id,
                user,
                verified: Boolean(r.verified || r.isVerifiedBuyer),
                rating,
                dateLabel,
                title: r.title,
                text: String(text),

            };
        })
        .filter((x) => x.text.trim().length > 0);
}
