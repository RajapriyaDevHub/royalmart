// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import HomePage from "./pages/home/HomePage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import UserPreferencesPage from "./pages/account/UserPreferencesPage";
import CategoryPage from "./pages/shop/CategoryPage";
import ProductDetailsPage from "./pages/product/ProductDetailsPage";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* default -> login */}
        // in App.tsx or routes
        <Route path="/shop/category/:categoryId" element={<CategoryPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/account" element={<UserPreferencesPage />} />
        <Route path="/product/:productId" element={<ProductDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
