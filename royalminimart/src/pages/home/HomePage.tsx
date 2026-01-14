// src/pages/home/HomePage.tsx
import React, { useEffect, useState } from "react";

import type {
  HomeApiResponse,
  HomeCategoryItem,
  HomeProductApi,
  Product,
  TopDealsByType,
} from "./Home.types";

import {
  API_BASE_URL,
  extractTopDealsByType,
  flattenTopFeaturedForType,
  mapApiProductToUi,
  fallbackDrinkProducts,
  fallbackGroceryProducts,
} from "./Home.utils";

// ✅ your actual folder is src/component/home (NOT src/components/home)
import Header from "../../component/home/Header";
import HeroSection, { BenefitsRow } from "../../component/home/HeroSection";
import ShopByCategory from "../../component/home/ShopByCategory";
import HotThisWeek from "../../component/home/HotThisWeek";
import TopProducts from "../../component/home/TopProducts";
import DealOfTheDay from "../../component/home/DealOfTheDay";
import FeaturedProducts from "../../component/home/FeaturedProducts";
import NewArrivals from "../../component/home/NewArrivals";
import Footer from "../../component/home/Footer";

const HomePage: React.FC = () => {
  const [homeCategories, setHomeCategories] = useState<HomeCategoryItem[]>([]);
  const [featuredGrocery, setFeaturedGrocery] = useState<Product[]>([]);
  const [featuredDrinks, setFeaturedDrinks] = useState<Product[]>([]);
  const [newProductsList, setNewProductsList] = useState<Product[]>([]);
  const [hotProduct, setHotProduct] = useState<Product | null>(null);
  const [dealProduct, setDealProduct] = useState<Product | null>(null);

  const [topDealsByType, setTopDealsByType] = useState<TopDealsByType>({
    grocery: [],
    liquor: [],
  });

  const [isHomeLoading, setIsHomeLoading] = useState(false);
  const [homeError, setHomeError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setIsHomeLoading(true);
        setHomeError(null);

        const res = await fetch(`${API_BASE_URL}/api/home`, {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to load home data");

        const json: HomeApiResponse = await res.json();
        if (!json.success || !json.data) throw new Error("Invalid home data");

        const {
          categories,
          newProducts,
          hotThisWeek,
          dealOfTheDay,
          topFeatured,
          topDeals,
        } = json.data;

        // ---------------- SHOP BY CATEGORY ----------------
        if (Array.isArray(categories) && categories.length) {
          const allowedTypes = new Set(["grocery", "liquor"]);

          const allItems: HomeCategoryItem[] = categories
            .filter((group) => {
              const type = (group.productType ?? "")
                .toString()
                .toLowerCase()
                .trim();
              return allowedTypes.has(type);
            })
            .flatMap((group) => {
              const normalizedType = (group.productType ?? "")
                .toString()
                .toLowerCase()
                .trim();

              return (group.items ?? []).map((cat) => ({
                ...cat,
                productType: normalizedType,
              }));
            })
            .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

          setHomeCategories(allItems);
        } else {
          setHomeCategories([]);
        }

        // ---------------- TOP DEALS (Grocery + Liquor lists) ----------------
        setTopDealsByType(extractTopDealsByType(topDeals));

        // ---------------- newProducts -> UI products ----------------
        const apiNew: HomeProductApi[] = Array.isArray(newProducts)
          ? newProducts
          : [];
        const uiNew: Product[] = apiNew.map(mapApiProductToUi);

        setNewProductsList(
          uiNew.length
            ? uiNew
            : [...fallbackGroceryProducts, ...fallbackDrinkProducts]
        );

        // ---------------- FEATURED from topFeatured (✅ NO slice to 4) ----------------
        const topGroceryApi = flattenTopFeaturedForType(topFeatured, "grocery");
        const topLiquorApi = flattenTopFeaturedForType(topFeatured, "liquor");

        const topGroceryUi = topGroceryApi.map(mapApiProductToUi);
        const topLiquorUi = topLiquorApi.map(mapApiProductToUi);

        const groceryFromNew = uiNew.filter((p) => !p.isDrink);
        const liquorFromNew = uiNew.filter((p) => p.isDrink);

        // ✅ IMPORTANT: do NOT slice here — pass ALL products
        setFeaturedGrocery(
          topGroceryUi.length
            ? topGroceryUi
            : groceryFromNew.length
            ? groceryFromNew
            : fallbackGroceryProducts
        );

        setFeaturedDrinks(
          topLiquorUi.length
            ? topLiquorUi
            : liquorFromNew.length
            ? liquorFromNew
            : fallbackDrinkProducts
        );

        // ---------------- HOT THIS WEEK ----------------
        setHotProduct(
          hotThisWeek ? mapApiProductToUi(hotThisWeek) : uiNew[0] || null
        );

        // ---------------- DEAL OF THE DAY ----------------
        if (dealOfTheDay) {
          setDealProduct(mapApiProductToUi(dealOfTheDay));
        } else {
          const bestByDiscount =
            uiNew.reduce<Product | null>((best, p) => {
              if (!best) return p;
              const cur = p.discount ?? 0;
              const bestVal = best.discount ?? 0;
              return cur > bestVal ? p : best;
            }, null) ||
            uiNew[0] ||
            null;

          setDealProduct(bestByDiscount);
        }
      } catch (err) {
        console.error("Error loading home data", err);
        setHomeError("Unable to load home content right now.");

        setHomeCategories([]);
        setFeaturedGrocery(fallbackGroceryProducts);
        setFeaturedDrinks(fallbackDrinkProducts);

        // ✅ fixed bug here
        setNewProductsList([
          ...fallbackGroceryProducts,
          ...fallbackDrinkProducts,
        ]);

        setHotProduct(fallbackGroceryProducts[0] || null);
        setDealProduct(
          fallbackGroceryProducts[1] || fallbackGroceryProducts[0] || null
        );
        setTopDealsByType({ grocery: [], liquor: [] });
      } finally {
        setIsHomeLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-rose-50 to-rose-200 px-1 sm:px-2 lg:px-4">
      <div className="w-full max-w-[1600px] mx-auto bg-white/95 rounded-[32px] shadow-[0_18px_60px_rgba(0,0,0,0.15)] my-4 sm:my-6 lg:my-8 overflow-hidden flex flex-col">
        <Header />

        <main className="px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-8">
          <HeroSection />
          <BenefitsRow />

          <ShopByCategory
            categories={homeCategories}
            isLoading={isHomeLoading}
            error={homeError}
          />

          <section className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start">
            <aside className="space-y-4">
              <HotThisWeek hotProduct={hotProduct} />
              <TopProducts topDealsByType={topDealsByType} />
              <DealOfTheDay dealProduct={dealProduct} />
            </aside>

            <div className="space-y-6">
              <FeaturedProducts
                featuredGrocery={featuredGrocery}
                featuredDrinks={featuredDrinks}
              />
              <NewArrivals products={newProductsList} />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
