// src/pages/auth/ForgotPasswordPage.tsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineUserCircle,
  HiOutlineLockClosed,
  HiCheckCircle,
} from "react-icons/hi";

import logo from "../../assets/logo-royal.png";
import heroGrocery from "../../assets/forgotpassword.png";

type Step = "IDENTIFY" | "OTP" | "RESET" | "SUCCESS";

// same base that you use elsewhere
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("IDENTIFY");
  const [email, setEmail] = useState(""); // username/email
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // shared styles to align with LoginPage
  const inputWrapperClass =
    "relative rounded-2xl border bg-gray-50/80 flex items-center transition-all duration-150 border-gray-200 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200";
  const inputClass =
    "w-full bg-transparent py-3 pr-4 text-sm outline-none rounded-2xl text-gray-800";

  const primaryButtonClass =
    "inline-flex items-center justify-center rounded-2xl bg-rose-900 text-white px-8 py-3 text-sm font-semibold shadow-md transition-all duration-150 hover:bg-rose-800 hover:-translate-y-[1px] hover:shadow-lg active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed";

  /* ------------------------- STEP 1 – send code ------------------------- */

  const handleIdentifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!email.trim()) {
      setError("Please enter your registered email.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/api/users/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!res.ok) {
        let message = "Unable to send verification code. Please try again.";
        try {
          const data = await res.json();
          if (data?.message) message = data.message;
        } catch {
          /* ignore json error */
        }
        throw new Error(message);
      }

      setInfo(
        "We’ve sent a verification code to your registered email address."
      );
      setStep("OTP");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unexpected error occurred. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------------- STEP 2 – validate code --------------------- */

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!otp.trim()) {
      setError("Please enter the verification code.");
      return;
    }

    if (!email.trim()) {
      setError("Missing email. Please go back and enter your email again.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/api/users/verify-reset-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          code: otp.trim(),
        }),
      });

      if (!res.ok) {
        let message = "The code is invalid or has expired.";
        try {
          const data = await res.json();
          if (data?.message) message = data.message;
        } catch {
          /* ignore JSON parse errors */
        }
        throw new Error(message);
      }

      setInfo("Code verified. You can now set a new password.");
      setStep("RESET");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not verify the code.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------------- STEP 3 – reset password -------------------- */

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!password || !confirmPassword) {
      setError("Please enter and confirm your new password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/api/users/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          code: otp.trim(),
          newPassword: password,
          confirmPassword,
        }),
      });

      if (!res.ok) {
        let message = "Unable to reset password. Please try again.";
        try {
          const data = await res.json();
          if (data?.message) message = data.message;
        } catch {
          /* ignore */
        }
        throw new Error(message);
      }

      setStep("SUCCESS");

      // small delay so the success screen is visible, then go to login
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unexpected error occurred.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------------- resend code (step 2) ----------------------- */

  const handleResendCode = async () => {
    if (!email.trim()) return;
    setError(null);
    setInfo(null);

    try {
      setIsSubmitting(true);
      const res = await fetch(`${API_BASE_URL}/api/users/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!res.ok) {
        throw new Error("Unable to resend code. Please try again.");
      }

      setInfo("A new verification code has been sent to your email.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not resend the code.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------------- UI helpers -------------------------------- */

  const renderFormBody = () => {
    switch (step) {
      case "IDENTIFY":
        return (
          <form onSubmit={handleIdentifySubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Registered Email
              </label>
              <div className={inputWrapperClass}>
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineUserCircle />
                </span>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className={primaryButtonClass}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Verification Code"}
              </button>
            </div>
          </form>
        );

      case "OTP":
        return (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Verification Code
              </label>
              <div className={inputWrapperClass}>
                <input
                  type="text"
                  className={`${inputClass} pl-4`}
                  placeholder="Enter 6-digit verification code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
              <div className="mt-2 text-xs text-gray-500 flex items-center justify-between">
                <span>Didn’t receive any code?</span>
                <button
                  type="button"
                  onClick={handleResendCode}
                  className="text-rose-700 font-semibold hover:underline"
                  disabled={isSubmitting}
                >
                  Resend code
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className={primaryButtonClass}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Verifying..." : "Verify Code"}
              </button>
            </div>
          </form>
        );

      case "RESET":
        return (
          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <div className={inputWrapperClass}>
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineLockClosed />
                </span>
                <input
                  type="password"
                  className={inputClass}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className={inputWrapperClass}>
                <span className="pl-4 pr-2 text-gray-400 text-lg">
                  <HiOutlineLockClosed />
                </span>
                <input
                  type="password"
                  className={inputClass}
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <p className="mt-2 text-xs text-gray-400">
                Min 8 characters, include uppercase, lowercase, number &amp;
                special character.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className={primaryButtonClass}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating..." : "Reset Password"}
              </button>
            </div>
          </form>
        );

      case "SUCCESS":
        return (
          <div className="flex flex-col items-center justify-center py-10 space-y-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 border border-green-200 mb-2">
              <HiCheckCircle className="text-3xl text-green-500" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              Password changed successfully
            </h2>
            <p className="text-sm text-gray-500 text-center max-w-xs">
              You will be redirected to the sign-in page. Use your new password
              to access your Royal Mini Mart account.
            </p>
            <Link
              to="/login"
              className="mt-4 rounded-2xl bg-rose-900 text-white font-semibold px-8 py-3 text-sm shadow-md hover:bg-rose-800 transition-all duration-150 hover:-translate-y-[1px] hover:shadow-lg active:scale-[0.98]"
            >
              Go to Sign In now
            </Link>
          </div>
        );
    }
  };

  const renderTitle = () => {
    switch (step) {
      case "IDENTIFY":
        return "Forgot Password";
      case "OTP":
        return "Enter Verification Code";
      case "RESET":
        return "Reset Password";
      case "SUCCESS":
        return "Password Updated";
    }
  };

  const renderSubtitle = () => {
    switch (step) {
      case "IDENTIFY":
        return "Enter your registered email to receive a one-time code.";
      case "OTP":
        return "We’ve sent a verification code to your registered email.";
      case "RESET":
        return "Create a strong password to keep your account secure.";
      case "SUCCESS":
        return "";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-rose-50 to-rose-200 px-3 sm:px-4">
      <div
        className="
          w-full max-w-6xl
          bg-white/95 backdrop-blur-sm 
          rounded-[32px] border border-rose-50
          shadow-[0_18px_60px_rgba(0,0,0,0.15)]
          overflow-hidden flex flex-col lg:flex-row
          my-6 sm:my-10 lg:my-0
          lg:min-h-[460px]
        "
      >
        {/* Left: illustration + brand (desktop) */}
        <div className="hidden lg:flex lg:w-1/2 flex-col px-10 py-10 bg-gradient-to-b from-white via-rose-50 to-rose-100">
          <div className="flex-1 flex items-center justify-center">
            <img
              src={heroGrocery}
              alt="Royal Mini Mart groceries"
              className="w-full max-w-xl h-auto object-contain drop-shadow-xl"
            />
          </div>

          <div className="mt-8 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Royal Mini Mart logo"
                className="h-14 w-14 rounded-full object-contain"
              />
              <div>
                <h2 className="text-2xl font-semibold text-rose-900">
                  Royal Mini Mart
                </h2>
                <p className="text-xs text-gray-500">
                  Safe payments · Fast delivery · Fresh products
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: flow steps */}
        <div className="w-full lg:w-1/2 px-8 sm:px-10 py-10 flex flex-col bg-white/80">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-xl font-semibold text-gray-900">
              {renderTitle()}
            </h1>
            <p className="text-xs text-gray-500">
              Remember your password?{" "}
              <Link
                to="/login"
                className="font-semibold text-rose-700 hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>

          {step !== "SUCCESS" && (
            <p className="text-sm text-gray-500 mb-6">{renderSubtitle()}</p>
          )}

          {(error || info) && (
            <div className="mb-4 text-xs">
              {error && (
                <p className="text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-xl">
                  {error}
                </p>
              )}
              {info && (
                <p className="mt-2 text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl">
                  {info}
                </p>
              )}
            </div>
          )}

          <div className="flex-1">{renderFormBody()}</div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
