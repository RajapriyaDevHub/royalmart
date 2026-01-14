// src/pages/account/UserPreferencesPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineClipboardList,
  HiOutlineLockClosed,
  HiOutlineCreditCard,
  HiOutlineHeart,
  HiOutlineSupport,
  HiOutlineLogout,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineHome,
  HiOutlineLocationMarker,
  HiOutlineTrash,
  HiOutlineX,
  HiOutlineCheck,
} from "react-icons/hi";

import logo from "../../assets/logo-royal.png";

type TabKey =
  | "personal"
  | "orders"
  | "security"
  | "payments"
  | "saved"
  | "support";

type Address = {
  id: number;
  label: string;
  line1: string;
  city: string;
  isPrimary: boolean;
};

type OrderItem = {
  name: string;
  qty: number;
  price: number;
};

type Order = {
  id: number;
  code: string;
  placedOn: string;
  status: "Delivered" | "On the way" | "Processing";
  total: number;
  items: OrderItem[];
};

type PaymentMethod = {
  id: number;
  brand: "Visa" | "Mastercard" | "Debit";
  last4: string;
  holder: string;
  exp: string;
  isDefault: boolean;
};

type SavedItem = {
  id: number;
  name: string;
  subtitle: string;
  price: number;
};

const MAX_ADDRESSES = 3;

const UserPreferencesPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>("personal");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // personal details
  // personal details
  const [fullName, setFullName] = useState("Rajapriya");
  const [gender, setGender] = useState<string>("");
  const [showGender, setShowGender] = useState(false); // ✅ add this line
  const genderOptions = [
    { value: "", label: "Select gender" },
    { value: "female", label: "Female" },
    { value: "male", label: "Male" },
    { value: "na", label: "Prefer not to say" },
  ];
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("rajapriyamariappan@gmail.com");
  const [phone, setPhone] = useState("+1 (587) 000-0000");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      label: "Home",
      line1: "1234 106 St NW",
      city: "Edmonton, AB T6E 0Y1",
      isPrimary: true,
    },
  ]);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddressLabel, setNewAddressLabel] = useState("");
  const [newAddressLine1, setNewAddressLine1] = useState("");
  const [newAddressCity, setNewAddressCity] = useState("");

  // orders
  const [orders] = useState<Order[]>([
    {
      id: 1,
      code: "RM-10024",
      placedOn: "2025-11-21",
      status: "Delivered",
      total: 42.3,
      items: [
        { name: "Fresh Tomatoes (1kg)", qty: 2, price: 7.98 },
        { name: "Broccoli (500g)", qty: 1, price: 2.49 },
        { name: "Whole Wheat Bread", qty: 1, price: 3.2 },
      ],
    },
    {
      id: 2,
      code: "RM-09987",
      placedOn: "2025-11-10",
      status: "Delivered",
      total: 19.75,
      items: [
        { name: "Fresh Tomatoes (1kg)", qty: 2, price: 7.98 },
        { name: "Broccoli (500g)", qty: 1, price: 2.49 },
        { name: "Whole Wheat Bread", qty: 1, price: 3.2 },
      ],
    },
  ]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // security
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // show / hide toggles
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // payments
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: 1,
      brand: "Visa",
      last4: "1234",
      holder: "Rajapriya M",
      exp: "07/27",
      isDefault: true,
    },
  ]);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [newCardBrand, setNewCardBrand] = useState<
    "Visa" | "Mastercard" | "Debit"
  >("Visa");
  const [newCardHolder, setNewCardHolder] = useState("");
  const [newCardNumber, setNewCardNumber] = useState("");
  const [newCardExp, setNewCardExp] = useState("");

  // saved items
  const [savedItems, setSavedItems] = useState<SavedItem[]>([
    { id: 1, name: "Fresh Tomatoes", subtitle: "1kg pack", price: 3.99 },
    { id: 2, name: "Organic Bananas", subtitle: "6 pcs", price: 2.49 },
  ]);

  const handleLogout = () => {
    // clear auth if you store token
    // localStorage.removeItem("token");
    navigate("/login");
  };

  // address helpers
  const handleSetPrimaryAddress = (id: number) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isPrimary: addr.id === id }))
    );
  };

  const handleDeleteAddress = (id: number) => {
    setAddresses((prev) => {
      const filtered = prev.filter((a) => a.id !== id);
      if (filtered.length && !filtered.some((a) => a.isPrimary)) {
        filtered[0].isPrimary = true;
      }
      return filtered;
    });
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newAddressLabel.trim() ||
      !newAddressLine1.trim() ||
      !newAddressCity.trim()
    )
      return;
    if (addresses.length >= MAX_ADDRESSES) return;

    setAddresses((prev) => [
      ...prev,
      {
        id: Date.now(),
        label: newAddressLabel.trim(),
        line1: newAddressLine1.trim(),
        city: newAddressCity.trim(),
        isPrimary: prev.length === 0,
      },
    ]);
    setNewAddressLabel("");
    setNewAddressLine1("");
    setNewAddressCity("");
    setShowAddAddress(false);
  };

  // payments helpers
  const handleSetDefaultPayment = (id: number) => {
    setPaymentMethods((prev) =>
      prev.map((m) => ({ ...m, isDefault: m.id === id }))
    );
  };

  const handleDeletePayment = (id: number) => {
    setPaymentMethods((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSaveNewPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardHolder.trim() || !newCardNumber.trim() || !newCardExp.trim())
      return;

    const last4 = newCardNumber.replace(/\s+/g, "").slice(-4);

    setPaymentMethods((prev) => [
      ...prev,
      {
        id: Date.now(),
        brand: newCardBrand,
        last4,
        holder: newCardHolder.trim(),
        exp: newCardExp.trim(),
        isDefault: prev.length === 0,
      },
    ]);

    setNewCardHolder("");
    setNewCardNumber("");
    setNewCardExp("");
    setNewCardBrand("Visa");
    setShowAddPayment(false);
  };

  const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "personal", label: "Personal details", icon: <HiOutlineUser /> },
    { key: "orders", label: "My orders", icon: <HiOutlineClipboardList /> },
    {
      key: "security",
      label: "Login & security",
      icon: <HiOutlineLockClosed />,
    },
    { key: "payments", label: "Payments", icon: <HiOutlineCreditCard /> },
    { key: "saved", label: "Saved items", icon: <HiOutlineHeart /> },
    { key: "support", label: "Customer support", icon: <HiOutlineSupport /> },
  ];

  // ---- CONTENT RENDERERS ----------------------------------------------------

  const renderDeliveryAddresses = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-rose-900">
          Delivery addresses
        </h3>
        <button
          type="button"
          disabled={addresses.length >= MAX_ADDRESSES}
          onClick={() => setShowAddAddress(true)}
          className={`text-xs font-semibold ${
            addresses.length >= MAX_ADDRESSES
              ? "text-gray-400 cursor-not-allowed"
              : "text-rose-700 hover:text-rose-900"
          }`}
        >
          + Add address (max {MAX_ADDRESSES})
        </button>
      </div>

      <div className="space-y-3">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`relative w-full max-w-xl rounded-2xl border px-4 py-3 shadow-sm bg-white/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 transition-all ${
              addr.isPrimary
                ? "border-rose-300 bg-rose-50/60"
                : "border-gray-200 hover:border-rose-200 hover:shadow-md"
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-rose-700">
                {addr.label.toLowerCase().includes("home") ? (
                  <HiOutlineHome />
                ) : (
                  <HiOutlineLocationMarker />
                )}
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-gray-800">
                    {addr.label}
                  </p>
                  {addr.isPrimary && (
                    <span className="inline-flex items-center rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800">
                      Primary
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600 mt-0.5">
                  {addr.line1}, {addr.city}
                </p>
                <button
                  type="button"
                  onClick={() => handleSetPrimaryAddress(addr.id)}
                  className="mt-1 text-[11px] font-semibold text-rose-700 hover:text-rose-900"
                >
                  Set as primary
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleDeleteAddress(addr.id)}
              className="inline-flex items-center gap-1 self-end text-[11px] font-medium text-gray-400 hover:text-red-500"
            >
              <HiOutlineTrash className="text-xs" /> Remove
            </button>
          </div>
        ))}

        {addresses.length === 0 && (
          <p className="text-xs text-gray-500 italic">
            No addresses added yet. Add one to speed up checkout.
          </p>
        )}
      </div>
    </div>
  );

  const renderNotificationsCard = () => (
    <div className="w-full max-w-md rounded-3xl border border-rose-50 bg-white/80 shadow-sm px-5 py-4">
      <h3 className="text-sm font-semibold text-rose-900 mb-1">
        Delivery notifications
      </h3>
      <p className="text-xs text-gray-500 mb-3">
        Choose how you&apos;d like to hear about your orders and special offers.
      </p>

      <div className="space-y-2">
        <label className="flex items-center gap-3 rounded-2xl bg-rose-50/40 px-3 py-2.5 cursor-pointer border border-transparent hover:border-rose-200">
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e.target.checked)}
            className="h-4 w-4 rounded border-rose-400 text-rose-700 focus:ring-rose-500 accent-rose-700"
          />
          <span className="flex items-center gap-2 text-[13px] text-gray-800">
            <HiOutlineMail className="text-rose-600" />
            Email alerts for orders &amp; offers
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-2xl bg-rose-50/40 px-3 py-2.5 cursor-pointer border border-transparent hover:border-rose-200">
          <input
            type="checkbox"
            checked={smsNotifications}
            onChange={(e) => setSmsNotifications(e.target.checked)}
            className="h-4 w-4 rounded border-rose-400 text-rose-700 focus:ring-rose-500 accent-rose-700"
          />
          <span className="flex items-center gap-2 text-[13px] text-gray-800">
            <HiOutlinePhone className="text-rose-600" />
            SMS updates for deliveries
          </span>
        </label>
      </div>
    </div>
  );

  const renderPersonalTab = () => (
    <div className="space-y-6">
      {/* basic info */}
      <section className="rounded-3xl border border-rose-50 bg-white/90 shadow-sm px-5 py-5 max-w-2xl">
        <h2 className="text-base font-semibold text-rose-900 mb-4">
          Personal details
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1 text-xs sm:text-sm">
            <label className="font-medium text-gray-700">Full name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <label className="font-medium text-gray-700">Date of birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>

          <div className="space-y-1 text-xs sm:text-sm relative">
            <label className="font-medium text-gray-700">Gender</label>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowGender((prev) => !prev)}
                className="
        w-full text-left
        flex items-center justify-between
        rounded-2xl border bg-gray-50/80
        border-gray-200 px-3 py-2.5
        text-sm text-gray-800
        transition-all duration-150
        focus:outline-none
        focus:border-rose-500 focus:ring-2 focus:ring-rose-200
      "
              >
                <span>
                  {genderOptions.find((g) => g.value === gender)?.label ??
                    "Select gender"}
                </span>
                <span className="ml-2 text-gray-400 text-xs">▼</span>
              </button>

              {showGender && (
                <div
                  className="
          absolute z-20 mt-1 w-full
          rounded-2xl border border-rose-100 bg-white
          shadow-[0_12px_30px_rgba(0,0,0,0.08)]
          overflow-hidden
        "
                >
                  {genderOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setGender(opt.value);
                        setShowGender(false);
                      }}
                      className={`
              w-full text-left px-3 py-2.5 text-sm
              transition-colors duration-100
              ${
                opt.value === gender
                  ? "bg-rose-50 text-rose-900 font-medium"
                  : "bg-white text-gray-700 hover:bg-rose-50/80"
              }
            `}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <label className="font-medium text-gray-700">
              Notification email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <label className="font-medium text-gray-700">Phone number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>
        </div>
      </section>

      {/* addresses + notifications */}
      <section className="flex flex-col lg:flex-row gap-6 items-start">
        {renderDeliveryAddresses()}
        {renderNotificationsCard()}
      </section>
    </div>
  );

  const renderOrdersTab = () => (
    <div className="space-y-4">
      <h2 className="text-base font-semibold text-rose-900">My orders</h2>
      <p className="text-xs text-gray-500 mb-2">
        View your recent orders and track deliveries.
      </p>
      <div className="space-y-3">
        {orders.map((order) => (
          <button
            key={order.id}
            type="button"
            onClick={() => setSelectedOrder(order)}
            className="w-full max-w-2xl flex items-center justify-between rounded-3xl border border-rose-50 bg-white/90 px-4 py-3 text-left shadow-sm hover:shadow-md hover:border-rose-200 transition-all"
          >
            <div>
              <p className="text-sm font-semibold text-rose-900">
                Order #{order.code}
              </p>
              <p className="text-xs text-gray-500">
                Placed on {order.placedOn} ·{" "}
                <span className="font-medium text-rose-700">
                  {order.status}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm font-semibold text-rose-700">
                ${order.total.toFixed(2)}
              </p>
              <span className="text-xs text-rose-800 font-medium bg-rose-50 px-3 py-1 rounded-full">
                View details
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderSecurityTab = () => {
    const passwordsMatch =
      newPassword.length > 0 &&
      confirmPassword.length > 0 &&
      newPassword === confirmPassword;

    return (
      <div className="space-y-5 max-w-3xl">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-rose-900">
              Login &amp; security
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Update your password regularly to keep your Royal Mini Mart
              account safe.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-700">
            <HiOutlineLockClosed className="text-xs" />
            Recommended every 3–6 months
          </span>
        </div>

        <section className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-start">
          {/* form card */}
          <div className="rounded-[28px] border border-rose-100 bg-gradient-to-br from-rose-50/80 via-white to-rose-50/60 shadow-sm px-6 py-5 space-y-4">
            <div className="space-y-1 text-xs sm:text-sm">
              <label className="font-medium text-gray-800">
                Current password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 pr-16 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword((v) => !v)}
                  className="absolute inset-y-0 right-2 my-1 rounded-full px-3 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                >
                  {showCurrentPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="space-y-1 text-xs sm:text-sm">
              <label className="font-medium text-gray-800">New password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 pr-16 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((v) => !v)}
                  className="absolute inset-y-0 right-2 my-1 rounded-full px-3 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                >
                  {showNewPassword ? "Hide" : "Show"}
                </button>
              </div>
              <p className="text-[11px] text-gray-400">
                Use at least 8 characters with a mix of letters and numbers.
              </p>
            </div>

            <div className="space-y-1 text-xs sm:text-sm">
              <label className="font-medium text-gray-800">
                Confirm new password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 pr-16 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute inset-y-0 right-2 my-1 rounded-full px-3 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

              {passwordsMatch && (
                <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700">
                  <HiOutlineCheck className="text-xs" />
                  Passwords match
                </p>
              )}
            </div>

            <button
              type="button"
              className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-rose-900 px-6 py-2 text-sm font-semibold text-white shadow-md hover:bg-rose-800 hover:-translate-y-[1px] transition-all"
            >
              <HiOutlineCheck className="text-base" />
              Save password
            </button>
          </div>

          {/* helper card */}
          <div className="rounded-[28px] border border-rose-50 bg-white/95 shadow-sm px-5 py-4 space-y-3">
            <p className="text-xs font-semibold text-gray-800">
              Keep your account protected
            </p>
            <ul className="text-[11px] sm:text-xs text-gray-600 space-y-1.5">
              <li>
                • Avoid using the same password as your email or banking apps.
              </li>
              <li>
                • Don&apos;t share your password with anyone, including delivery
                staff.
              </li>
              <li>
                • Enable browser or password-manager autofill instead of writing
                it down.
              </li>
              <li>
                • If you notice any suspicious activity, change your password
                immediately.
              </li>
            </ul>
          </div>
        </section>
      </div>
    );
  };

  const renderPaymentsTab = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between max-w-2xl">
        <div>
          <h2 className="text-base font-semibold text-rose-900">Payments</h2>
          <p className="text-xs text-gray-500">
            Manage saved cards used for quick checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddPayment(true)}
          className="text-xs font-semibold text-rose-700 hover:text-rose-900"
        >
          + Add new method
        </button>
      </div>

      <div className="flex flex-wrap gap-4">
        {paymentMethods.map((pm) => (
          <div
            key={pm.id}
            className="relative w-[280px] h-[170px] rounded-3xl bg-gradient-to-br from-rose-50 via-rose-50 to-rose-100 shadow-md border border-white overflow-hidden flex flex-col justify-between p-4"
          >
            <div className="flex items-center justify-between text-[11px] text-rose-700">
              <span className="font-semibold">{pm.brand}</span>
              <span className="inline-flex items-center gap-1 text-rose-700">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                Saved
              </span>
            </div>

            <div>
              <p className="tracking-[0.2em] text-sm font-semibold text-gray-800 mb-1">
                •••• •••• •••• {pm.last4}
              </p>
              <p className="text-[11px] text-gray-600">
                Card holder: <span className="font-medium">{pm.holder}</span>
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <div className="flex flex-col">
                <span className="text-gray-500">Expires</span>
                <span className="font-semibold text-gray-800">{pm.exp}</span>
              </div>
              <div className="flex items-center gap-3">
                {pm.isDefault && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-semibold font-semibold text-rose-800">
                    Default method
                  </span>
                )}
                {!pm.isDefault && (
                  <button
                    type="button"
                    onClick={() => handleSetDefaultPayment(pm.id)}
                    className="text-[10px] text-rose-700 font-semibold hover:text-rose-900"
                  >
                    Set default
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDeletePayment(pm.id)}
                  className="text-[10px] text-gray-500 hover:text-red-500"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}

        {paymentMethods.length === 0 && (
          <p className="text-xs text-gray-500 italic">
            No saved payment methods yet.
          </p>
        )}
      </div>
    </div>
  );

  const renderSavedItemsTab = () => (
    <div className="space-y-4">
      <h2 className="text-base font-semibold text-rose-900">Saved for later</h2>
      <p className="text-xs text-gray-500">
        Items you&apos;ve saved will stay here for your next order.
      </p>

      <div className="flex flex-wrap gap-3">
        {savedItems.map((item) => (
          <div
            key={item.id}
            className="w-full max-w-sm rounded-3xl border border-rose-50 bg-white/90 shadow-sm px-4 py-3 flex items-center justify-between gap-3 hover:border-rose-200 hover:shadow-md transition-all"
          >
            <div>
              <p className="text-sm font-semibold text-gray-900">{item.name}</p>
              <p className="text-xs text-gray-500">{item.subtitle}</p>
              <p className="mt-1 text-sm font-semibold text-rose-700">
                ${item.price.toFixed(2)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                type="button"
                className="rounded-full bg-rose-900 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-800 transition-colors"
              >
                Move to cart
              </button>
              <button
                type="button"
                onClick={() =>
                  setSavedItems((prev) => prev.filter((i) => i.id !== item.id))
                }
                className="text-[11px] text-gray-400 hover:text-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {savedItems.length === 0 && (
          <p className="text-xs text-gray-500 italic">
            You haven&apos;t saved any items yet.
          </p>
        )}
      </div>
    </div>
  );

  const renderSupportTab = () => (
    <div className="space-y-4 max-w-3xl">
      <h2 className="text-base font-semibold text-rose-900">
        Customer support
      </h2>
      <p className="text-xs text-gray-500">
        Need help with an order, payment, or your account? We&apos;re here for
        you.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-rose-50 bg-white/90 px-4 py-3 shadow-sm">
          <p className="text-xs font-semibold text-gray-800 mb-1">
            Email support
          </p>
          <p className="text-xs text-gray-500 mb-1">
            Write to us anytime at{" "}
            <a
              href="mailto:support@royalminimart.com"
              className="font-semibold text-rose-700"
            >
              support@royalminimart.com
            </a>
            .
          </p>
          <p className="text-[11px] text-gray-400">
            We typically respond within 24 hours.
          </p>
        </div>

        <div className="rounded-2xl border border-rose-50 bg-white/90 px-4 py-3 shadow-sm">
          <p className="text-xs font-semibold text-gray-800 mb-1">
            Call &amp; chat
          </p>
          <p className="text-xs text-gray-500 mb-1">
            Phone:{" "}
            <span className="font-semibold text-rose-700">
              +1 (800) 555-0123
            </span>
          </p>
          <p className="text-[11px] text-gray-400">
            Live chat available 9:00–18:00 (local time), Mon–Sat.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-rose-50 bg-white/90 px-4 py-4 shadow-sm max-w-xl">
        <p className="text-xs font-semibold text-gray-800 mb-2">
          Quick message
        </p>
        <textarea
          rows={3}
          placeholder="Tell us briefly what you need help with..."
          className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
        />
        <button className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-rose-900 px-5 py-2 text-xs font-semibold text-white shadow-md hover:bg-rose-800 hover:-translate-y-[1px] transition-all">
          Send message
        </button>
      </div>
    </div>
  );

  const renderActiveContent = () => {
    switch (activeTab) {
      case "personal":
        return renderPersonalTab();
      case "orders":
        return renderOrdersTab();
      case "security":
        return renderSecurityTab();
      case "payments":
        return renderPaymentsTab();
      case "saved":
        return renderSavedItemsTab();
      case "support":
        return renderSupportTab();
      default:
        return null;
    }
  };

  // ---- ORDER MODAL (beautified) ---------------------------------------------

  const OrderDetailsModal: React.FC<{ order: Order; onClose: () => void }> = ({
    order,
    onClose,
  }) => (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-rose-50 via-white to-rose-100">
          <div>
            <p className="text-sm font-semibold text-rose-900">
              Order #{order.code}
            </p>
            <p className="text-xs text-gray-500">
              Placed on {order.placedOn} ·{" "}
              <span className="font-medium text-rose-700">{order.status}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-1 text-gray-500 hover:bg-gray-200"
          >
            <HiOutlineX />
          </button>
        </div>

        <div className="px-5 py-4 space-y-3">
          <p className="text-xs font-semibold text-gray-800 mb-1">
            Items in this order
          </p>
          <div className="space-y-2">
            {order.items.map((it, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-sm text-gray-800"
              >
                <span>
                  {it.name}{" "}
                  <span className="text-xs text-gray-500">× {it.qty}</span>
                </span>
                <span className="text-sm text-gray-700">
                  ${(it.price * it.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="my-3 h-px bg-gray-200" />

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-900">Total</span>
            <span className="text-lg font-semibold text-rose-700">
              ${order.total.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-between px-5 py-3 bg-gray-50">
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full bg-rose-900 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-800">
              View invoice
            </button>
            <button className="rounded-full border border-gray-300 px-4 py-1.5 text-xs font-semibold text-gray-700 hover:border-rose-300 hover:text-rose-800">
              Track / return items
            </button>
          </div>
          <button className="rounded-full border border-gray-300 px-4 py-1.5 text-xs font-semibold text-gray-700 hover:border-rose-300 hover:text-rose-800">
            Reorder
          </button>
        </div>
      </div>
    </div>
  );

  // ---- ADD PAYMENT MODAL ----------------------------------------------------

  const AddPaymentModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <form
        onSubmit={handleSaveNewPayment}
        className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-rose-900">
            Add payment method
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-gray-100 p-1 text-gray-500 hover:bg-gray-200"
          >
            <HiOutlineX />
          </button>
        </div>

        <div className="px-5 py-4 space-y-3 text-xs sm:text-sm">
          <div className="space-y-1">
            <label className="font-medium text-gray-700">Card type</label>
            <select
              value={newCardBrand}
              onChange={(e) =>
                setNewCardBrand(
                  e.target.value as "Visa" | "Mastercard" | "Debit"
                )
              }
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            >
              <option value="Visa">Visa</option>
              <option value="Mastercard">Mastercard</option>
              <option value="Debit">Debit</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-medium text-gray-700">
              Card holder name
            </label>
            <input
              value={newCardHolder}
              onChange={(e) => setNewCardHolder(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>

          <div className="space-y-1">
            <label className="font-medium text-gray-700">Card number</label>
            <input
              value={newCardNumber}
              onChange={(e) => setNewCardNumber(e.target.value)}
              placeholder="1234 5678 9012 3456"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>

          <div className="space-y-1">
            <label className="font-medium text-gray-700">Expiry (MM/YY)</label>
            <input
              value={newCardExp}
              onChange={(e) => setNewCardExp(e.target.value)}
              placeholder="07/27"
              className="w-32 rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-gray-300 px-4 py-1.5 text-xs font-semibold text-gray-700 hover:border-rose-300 hover:text-rose-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-2xl bg-rose-900 px-5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-800"
          >
            Save card
          </button>
        </div>
      </form>
    </div>
  );

  // ---- ADD ADDRESS MODAL ----------------------------------------------------

  const AddAddressModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <form
        onSubmit={handleSaveNewAddress}
        className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-rose-900">
            Add delivery address
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-gray-100 p-1 text-gray-500 hover:bg-gray-200"
          >
            <HiOutlineX />
          </button>
        </div>

        <div className="px-5 py-4 space-y-3 text-xs sm:text-sm">
          <div className="space-y-1">
            <label className="font-medium text-gray-700">Label</label>
            <input
              value={newAddressLabel}
              onChange={(e) => setNewAddressLabel(e.target.value)}
              placeholder="Home, Work, etc."
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>
          <div className="space-y-1">
            <label className="font-medium text-gray-700">Street & number</label>
            <input
              value={newAddressLine1}
              onChange={(e) => setNewAddressLine1(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>
          <div className="space-y-1">
            <label className="font-medium text-gray-700">
              City & postal code
            </label>
            <input
              value={newAddressCity}
              onChange={(e) => setNewAddressCity(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-gray-300 px-4 py-1.5 text-xs font-semibold text-gray-700 hover:border-rose-300 hover:text-rose-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={addresses.length >= MAX_ADDRESSES}
            className="rounded-2xl bg-rose-900 px-5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-800 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Save address
          </button>
        </div>
      </form>
    </div>
  );

  // ---- MAIN RENDER ----------------------------------------------------------

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-rose-50 to-rose-200 px-3 sm:px-4 py-6 sm:py-10 flex justify-center">
      <div className="w-full max-w-6xl bg-white/95 backdrop-blur-sm rounded-[32px] border border-rose-50 shadow-[0_18px_60px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col md:flex-row">
        {/* LEFT SIDEBAR */}
        <aside className="w-full md:w-64 bg-gradient-to-b from-white via-rose-50 to-rose-100 border-b md:border-b-0 md:border-r border-rose-50">
          {/* brand header */}
          <div className="flex items-center gap-3 px-5 py-4">
            <img
              src={logo}
              alt="Royal Mini Mart"
              className="h-12 w-12 rounded-full object-contain shadow-sm"
            />
            <div>
              <p className="text-sm font-semibold text-rose-900">
                Royal Mini Mart
              </p>
              <p className="text-[11px] text-gray-500">
                Safe payments · Fast delivery · Fresh products
              </p>
            </div>
          </div>

          {/* mobile toggle */}
          <button
            type="button"
            className="md:hidden mx-4 mb-3 flex items-center justify-between rounded-2xl border border-rose-100 bg-white/80 px-4 py-2 text-xs font-medium text-gray-700"
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            <span>Account menu</span>
            <span className="text-lg">{mobileNavOpen ? "▴" : "▾"}</span>
          </button>

          <nav
            className={`${
              mobileNavOpen ? "block" : "hidden md:block"
            } px-3 pb-3 space-y-1 text-sm`}
          >
            {navItems.map((item) => {
              const isActive = item.key === activeTab;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.key);
                    if (window.innerWidth < 768) setMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-2xl px-3 py-2 ${
                    isActive
                      ? "bg-rose-900 text-white shadow-md"
                      : "text-gray-700 hover:bg-rose-50"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-xs sm:text-sm">{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleLogout}
              className="mt-2 w-full flex items-center gap-3 rounded-2xl px-3 py-2 text-xs sm:text-sm text-gray-500 hover:bg-rose-50"
            >
              <HiOutlineLogout className="text-lg" />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="flex-1 px-5 sm:px-8 py-6 overflow-y-auto">
          {renderActiveContent()}
        </main>
      </div>

      {/* MODALS */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
      {showAddPayment && (
        <AddPaymentModal onClose={() => setShowAddPayment(false)} />
      )}
      {showAddAddress && (
        <AddAddressModal onClose={() => setShowAddAddress(false)} />
      )}
    </div>
  );
};

export default UserPreferencesPage;
