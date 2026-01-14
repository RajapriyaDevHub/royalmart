// src/component/home/HeroSection.tsx
import React from "react";
import { HiOutlineChevronRight } from "react-icons/hi";

import heroGrocery from "../../assets/home-hero-grocery.png";
import heroDrinks from "../../assets/home-hero-drinks.png";
import heroBeans from "../../assets/home-hero-beans.png";

const HeroSection: React.FC = () => {
  return (
    <section className="grid lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1.1fr)] gap-4 lg:gap-5">
      {/* Main hero card */}
      <div
        className="
          rounded-[28px]
          bg-gradient-to-r from-rose-50 to-amber-50
          border border-rose-50
          shadow-md
          flex flex-col md:flex-row
          overflow-hidden
          min-h-[230px] sm:min-h-[280px] lg:min-h-[340px]
        "
      >
        {/* Text block */}
        <div className="flex-1 px-6 sm:px-8 py-8 lg:py-10 flex flex-col justify-center gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-rose-600 font-semibold mb-1">
              Fresh &amp; Organics
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[30px] font-bold text-emerald-900 leading-tight">
              Healthy Nutrition
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 max-w-md">
            Nor again is there anyone who loves to pursue{" "}
            <span className="font-medium text-gray-800">
              fresh groceries &amp; everyday essentials
            </span>{" "}
            but only occasionally circumstances.
          </p>

          <button
            type="button"
            className="
              mt-3 inline-flex items-center gap-1
              self-start shrink-0
              bg-rose-900 text-white
              text-[11px] font-semibold
              px-3 py-1 rounded-full
              shadow-md
              hover:bg-rose-800 hover:-translate-y-[0.5px] hover:shadow-lg
              active:scale-[0.99]
              transition-all
            "
          >
            Shop Now
            <HiOutlineChevronRight className="text-[11px]" />
          </button>
        </div>

        {/* Image block */}
        <div className="flex-1 relative flex">
          <img
            src={heroGrocery}
            alt="Grocery bag and vegetables"
            className="w-full h-full object-cover md:rounded-l-[32px] lg:rounded-l-[32px]"
          />
        </div>
      </div>

      {/* Right stacked promos */}
      <div className="flex flex-col gap-4">
        <div className="h-40 sm:h-48 lg:h-56 rounded-[24px] bg-gradient-to-b from-orange-100 via-orange-50 to-amber-100 border border-orange-200 shadow-md p-4 flex">
          <div className="flex-1 flex justify-between gap-3">
            <div className="flex flex-col justify-between py-1">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-700 font-semibold">
                Healthy Food
              </p>
              <h3 className="mt-1 text-lg font-semibold text-amber-900 leading-snug max-w-[9rem]">
                Everyday fresh &amp; More
              </h3>
              <p className="mt-1 text-[11px] text-amber-800">
                Great taste, trusted brands.
              </p>
            </div>
            <div className="flex-1 flex items-end justify-end">
              <img
                src={heroDrinks}
                alt="Drinks"
                className="max-h-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="h-40 sm:h-48 lg:h-56 rounded-[24px] bg-gradient-to-r from-lime-100 via-emerald-50 to-lime-100 border border-lime-200 shadow-md p-4 flex">
          <div className="flex-1 flex items-center gap-3">
            <div className="flex-1 space-y-1">
              <p className="text-xs text-emerald-700 font-semibold">40% Off</p>
              <p className="text-[13px] font-semibold text-emerald-900">
                Everyday Fresh
              </p>
              <p className="text-[11px] text-emerald-800">Start from $3.90</p>
            </div>
            <div className="w-28 h-full max-h-full rounded-2xl overflow-hidden flex items-center justify-center">
              <img
                src={heroBeans}
                alt="Beans and grains"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------ BENEFITS ROW (same as old) ----------------------------- */

const benefits = [
  {
    title: "Guaranteed",
    subtitle: "Genuine Products",
    icon: "🛡️",
    accent: "from-sky-50 to-sky-100",
  },
  {
    title: "100% Secure",
    subtitle: "Payment",
    icon: "💳",
    accent: "from-emerald-50 to-emerald-100",
  },
  {
    title: "Easy Return",
    subtitle: "Policy",
    icon: "🔄",
    accent: "from-amber-50 to-amber-100",
  },
  {
    title: "Free Shipping",
    subtitle: "on orders above $100",
    icon: "🚚",
    accent: "from-rose-50 to-rose-100",
  },
];

export const BenefitsRow: React.FC = () => (
  <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {benefits.map((b) => (
      <div
        key={b.title}
        className={`
          group flex items-center gap-3
          rounded-[999px]
          bg-gradient-to-r ${b.accent}
          border border-white/70
          shadow-[0_8px_30px_rgba(15,23,42,0.05)]
          px-5 py-3
          transition-all duration-200
          hover:-translate-y-[2px] hover:shadow-[0_14px_40px_rgba(15,23,42,0.10)]
        `}
      >
        <div className="relative h-10 w-10 shrink-0">
          <div className="absolute inset-0 rounded-full bg-white/80 shadow-[0_6px_16px_rgba(15,23,42,0.15)]" />
          <div className="relative h-full w-full rounded-full flex items-center justify-center text-lg">
            <span className="transition-transform duration-200 group-hover:scale-110">
              {b.icon}
            </span>
          </div>
        </div>

        <div className="leading-tight">
          <p className="text-sm font-semibold text-slate-900">{b.title}</p>
          <p className="text-[11px] text-slate-600">{b.subtitle}</p>
        </div>
      </div>
    ))}
  </section>
);

export default HeroSection;
