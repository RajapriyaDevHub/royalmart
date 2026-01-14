// src/pages/auth/SignupPage.tsx
import { Link } from "react-router-dom";
import React, { useState } from "react";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import logo from "../../assets/logo-royal.png";
import signupHero from "../../assets/signup-hero.png";

type Errors = {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
};

const SignupPage: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  // NEW: API state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiSuccess, setApiSuccess] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Errors = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required.";

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[0-9+\-\s()]{7,}$/.test(phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError(null);
    setApiSuccess(null);
    setIsSubmitting(true);

    // Split full name into first & last
    const parts = fullName.trim().split(" ");
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");

    try {
      const res = await fetch("/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          firstName,
          lastName,
          phone: phone.trim(),
        }),
      });

      if (!res.ok) {
        let message = "Failed to register. Please try again.";
        try {
          const data = await res.json();
          if (data?.message) message = data.message;
        } catch {
          // ignore JSON parse errors
        }
        throw new Error(message);
      }

      // If the backend returns something useful, you can read it here
      // const data = await res.json();
      // console.log("Registered user:", data);

      setApiSuccess("Account created successfully! You can now sign in.");
      // Optional: clear fields
      setFullName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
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
      <div
        className="
          w-full max-w-5xl 
          bg-white/95 backdrop-blur-sm 
          rounded-[32px] border border-rose-50
          shadow-[0_18px_60px_rgba(0,0,0,0.15)]
          overflow-hidden flex flex-col lg:flex-row
          my-4 sm:my-6 lg:my-8
          transition-transform duration-200 ease-out
          hover:lg:-translate-y-1
        "
      >
        {/* LEFT PANEL – brand / hero (desktop only) */}
        <div
          className="
            hidden lg:flex lg:w-1/2 flex-col justify-between
            px-10 py-10
            bg-gradient-to-b from-white via-rose-50 to-rose-100
          "
        >
          {/* Hero image block – cropped like reference design */}
          <div className="rounded-3xl overflow-hidden">
            <img
              src={signupHero}
              alt="Fresh groceries hero"
              className="w-full h-60 object-cover object-top"
            />
          </div>

          {/* Logo + brand text */}
          <div className="flex flex-col items-center justify-center pb-2">
            <img
              src={logo}
              alt="Royal Mini Mart"
              className="h-20 w-20 rounded-full object-contain mb-3 drop-shadow-md"
            />
            <h1 className="text-xl font-semibold text-rose-900 tracking-wide">
              Royal Mini Mart
            </h1>
            <p className="mt-2 text-xs text-gray-600 text-center max-w-xs leading-relaxed">
              Fresh groceries, everyday essentials and premium liquor delivered
              right to your door.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL – form */}
        <div className="w-full lg:w-1/2 px-6 sm:px-8 py-6 bg-white/80">
          {/* Top bar with "Sign In" link */}
          <div className="flex justify-end mb-1">
            <Link
              to="/login"
              className="text-xs sm:text-sm text-gray-500 hover:text-rose-800 hover:underline font-medium"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile brand header */}
          <div className="flex flex-col items-center mb-4 lg:hidden">
            <img
              src={logo}
              alt="Royal Mini Mart"
              className="h-14 w-14 rounded-full object-contain mb-2 shadow-md"
            />
            <h2 className="text-lg font-semibold text-rose-900">
              Royal Mini Mart
            </h2>
          </div>

          {/* Heading */}
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-rose-900">
              Create Account
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Join us and start shopping fresh groceries &amp; more.
            </p>
          </div>

          {/* API messages */}
          {apiError && (
            <div className="mb-3 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
              {apiError}
            </div>
          )}
          {apiSuccess && (
            <div className="mb-3 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
              {apiSuccess}
            </div>
          )}

          {/* FORM */}
          <form className="space-y-3.5" onSubmit={handleSubmit} noValidate>
            {/* Full Name */}
            <div className="space-y-1">
              <label
                htmlFor="fullName"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.fullName
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200 focus-within:shadow-sm"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineUser />
                </span>
                <input
                  id="fullName"
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-transparent py-2.5 pr-4 text-sm outline-none rounded-2xl"
                />
              </div>
              {errors.fullName && (
                <p className="text-xs text-red-500 mt-0.5">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label
                htmlFor="email"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.email
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200 focus-within:shadow-sm"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineMail />
                </span>
                <input
                  id="email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="JohnDoe@mail.com"
                  className="w-full bg-transparent py-2.5 pr-4 text-sm outline-none rounded-2xl"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500 mt-0.5">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label
                htmlFor="phone"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Phone Number
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.phone
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200 focus-within:shadow-sm"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlinePhone />
                </span>
                <input
                  id="phone"
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="2323479843"
                  className="w-full bg-transparent py-2.5 pr-4 text-sm outline-none rounded-2xl"
                />
              </div>
              {errors.phone && (
                <p className="text-xs text-red-500 mt-0.5">{errors.phone}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label
                htmlFor="password"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.password
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200 focus-within:shadow-sm"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineLockClosed />
                </span>
                <input
                  id="password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  className="w-full bg-transparent py-2.5 pr-10 text-sm outline-none rounded-2xl"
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
              <p className="text-[10px] text-gray-500 mt-0.5">
                Min 8 chars, include uppercase, lowercase, number &amp; special
                character.
              </p>
              {errors.password && (
                <p className="text-xs text-red-500 mt-0.5">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label
                htmlFor="confirmPassword"
                className="block text-xs sm:text-sm font-medium text-gray-700"
              >
                Confirm Password
              </label>
              <div
                className={`relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 ${
                  errors.confirmPassword
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200 focus-within:shadow-sm"
                }`}
              >
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineLockClosed />
                </span>
                <input
                  id="confirmPassword"
                  required
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  className="w-full bg-transparent py-2.5 pr-10 text-sm outline-none rounded-2xl"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors text-lg"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-0.5">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Register button */}
            <div className="pt-2 flex justify-center sm:justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  w-full sm:w-auto 
                  px-9 rounded-2xl bg-rose-900 text-white 
                  py-2.5 text-sm font-semibold shadow-md 
                  transition-all duration-150 
                  hover:bg-rose-800 hover:-translate-y-[1px] hover:shadow-lg 
                  active:scale-[0.98]
                  disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0
                "
              >
                {isSubmitting ? "Registering..." : "Register"}
              </button>
            </div>
          </form>

          {/* Footer – sign in (for mobile / bottom) */}
          <p className="mt-4 text-xs sm:text-sm text-center text-gray-600 lg:hidden">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-rose-800 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
