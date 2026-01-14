// src/component/home/Header.tsx
import React from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineSearch,
  HiOutlineUserCircle,
  HiOutlineHeart,
  HiOutlineShoppingCart,
} from "react-icons/hi";

import logo from "../../assets/logo-royal.png";

const Header: React.FC = () => {
  return (
    <header className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-b border-rose-50 bg-white/90">
      <div className="flex items-center gap-4 lg:gap-6">
        {/* Logo + brand */}
        <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
          <img
            src={logo}
            alt="Royal Mini Mart"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-contain"
          />
          <div className="leading-tight">
            <p className="text-sm sm:text-base font-semibold text-rose-900">
              Royal Mini Mart
            </p>
            <p className="hidden sm:block text-[11px] text-gray-500">
              Safe payments · Fast delivery · Fresh products
            </p>
          </div>
        </Link>

        {/* Search bar */}
        <div className="flex-1">
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-full border border-gray-200 bg-gray-50/70 pl-9 pr-4 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3 text-sm">
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center gap-1 text-rose-900 font-medium hover:text-rose-700"
          >
            <HiOutlineUserCircle className="text-lg" />
            <span>Login</span>
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-gray-200 text-gray-500 hover:border-rose-300 hover:text-rose-800 transition"
            aria-label="Wishlist"
          >
            <HiOutlineHeart className="text-lg" />
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-rose-900 text-white hover:bg-rose-800 shadow-md transition"
            aria-label="Cart"
          >
            <HiOutlineShoppingCart className="text-lg" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
