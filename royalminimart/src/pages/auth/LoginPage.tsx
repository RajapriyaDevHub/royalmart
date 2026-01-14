// src/pages/auth/LoginPage.tsx
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import logo from "../../assets/logo-royal.png";
import groceryHero from "../../assets/signin-hero.png";
import bestdeal from "../../assets/best-deal-badge.png";
import AnimatedDots from "../../component/AnimatedDots";

type Errors = {
  email?: string;
  password?: string;
};

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const navigate = useNavigate();

  const validate = (): boolean => {
    const newErrors: Errors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      if (!res.ok) {
        let message = "Login failed. Please check your credentials.";
        try {
          const data = await res.json();
          if (data?.message) message = data.message;
        } catch {
          /* ignore */
        }
        throw new Error(message);
      }

      const data = await res.json();
      console.log("Login success:", data);
      navigate("/");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unexpected error occurred.";
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-rose-50 to-rose-200 px-3 sm:px-4">
      {/* CARD */}
      <div
        className="
          w-full max-w-6xl
          bg-white/95 backdrop-blur-sm 
          rounded-[32px] border border-rose-50
          shadow-[0_18px_60px_rgba(0,0,0,0.15)]
          overflow-hidden flex flex-col lg:flex-row
          my-6 sm:my-10 lg:my-0
          lg:min-h-[460px]
          transition-transform duration-200 ease-out
          hover:lg:-translate-y-1
        "
      >
        {/* LEFT SIDE – promo panel (desktop only) */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-between px-10 py-10 bg-gradient-to-b from-white via-rose-50 to-rose-100">
          {/* Logo + title */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Royal Mini Mart"
              className="h-14 w-14 rounded-full object-contain"
            />
            <div>
              <h1 className="text-2xl font-semibold text-rose-900">
                Royal Mini Mart
              </h1>
              <p className="text-xs text-gray-500">
                Safe payments · Fast delivery · Fresh products
              </p>
            </div>
          </div>

          {/* Tagline + Best deal badge */}
          <div className="mt-10 flex items-start gap-4">
            <div className="flex-1 text-center">
              <p className="text-2xl font-extrabold text-green-700 tracking-wide">
                Fresh &amp; Healthy
              </p>
              <p className="mt-2 text-3xl xl:text-4xl font-semibold text-emerald-900 leading-snug">
                Grocery &amp; More
                <AnimatedDots />
              </p>
            </div>
            <div className="shrink-0">
              <img
                src={bestdeal}
                alt="Best deal"
                className="h-24 w-24 object-contain drop-shadow-md"
              />
            </div>
          </div>

          {/* Grocery image */}
          <div className="mt-8 flex justify-center">
            <img
              src={groceryHero}
              alt="Grocery bag"
              className="w-full max-w-md xl:max-w-lg object-contain drop-shadow-xl"
            />
          </div>
        </div>

        {/* RIGHT SIDE – login form */}
        <div className="w-full lg:w-1/2 px-7 sm:px-10 py-10 bg-white/80">
          {/* Brand header – visible only on mobile */}
          <div className="flex flex-col items-center mb-6 lg:hidden">
            <img
              src={logo}
              alt="Royal Mini Mart"
              className="h-16 w-16 rounded-full object-contain mb-3 shadow-md"
            />
            <h2 className="text-xl font-semibold text-rose-900">
              Royal Mini Mart
            </h2>
            <p className="text-sm text-rose-900 mt-1 text-center">
              Welcome back! Log in to continue.
            </p>
          </div>

          {/* Desktop title */}
          <div className="hidden lg:block mb-4">
            <h2 className="text-2xl font-semibold text-rose-900">
              Welcome back to Royal Mini Mart
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Log in to continue shopping fresh groceries &amp; more.
            </p>
          </div>

          {/* API error message */}
          {apiError && (
            <div className="mb-3 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
              {apiError}
            </div>
          )}

          {/* FORM */}
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Enter your email
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.email
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineMail />
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@mail.com"
                  className="w-full bg-transparent py-3 pr-4 text-sm outline-none rounded-2xl"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Enter your Password
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.password
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineLockClosed />
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  className="w-full bg-transparent py-3 pr-10 text-sm outline-none rounded-2xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors text-lg"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label className="inline-flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                />
                <span>Remember my account</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-rose-700 hover:underline font-medium"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex-1 h-px bg-gray-200" />
              <span>or continue using</span>
              <span className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Google + Login buttons */}
            <div className="flex flex-row flex-wrap gap-3">
              <button
                type="button"
                className="flex-1 min-w-[9rem] flex items-center justify-center gap-2 rounded-2xl border border-gray-300 bg-white py-2.5 text-sm font-medium text-gray-700 transition-all duration-150 hover:bg-gray-50 hover:-translate-y-[1px] hover:shadow-md"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 text-xs">
                  G
                </span>
                <span>oogle account</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  flex-1 min-w-[9rem] rounded-2xl bg-rose-900 text-white 
                  py-3 text-sm font-semibold shadow-md 
                  transition-all duration-150 
                  hover:bg-rose-800 hover:-translate-y-[1px] hover:shadow-lg 
                  active:scale-[0.98]
                  disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0
                "
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </div>
          </form>

          {/* Footer link */}
          <p className="mt-6 text-xs sm:text-sm text-center text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-rose-800 hover:underline inline-flex items-center gap-1"
            >
              Register Now <span>»</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
