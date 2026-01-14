// src/component/home/Footer.tsx
import React from "react";
import logo from "../../assets/logo-royal.png";

const Footer: React.FC = () => (
  <footer className="mt-auto border-t border-gray-100 bg-white/95">
    <div className="px-6 lg:px-10 py-6 grid gap-6 md:grid-cols-4 text-xs text-gray-600">
      <div className="space-y-2">
        <h5 className="text-sm font-semibold text-gray-900">Information</h5>
        <p>About Us</p>
        <p>Contact</p>
        <p>Check Out</p>
        <p>Services</p>
      </div>

      <div className="space-y-2">
        <h5 className="text-sm font-semibold text-gray-900">Account</h5>
        <p>My Account</p>
        <p>Shopping Cart</p>
        <p>Orders</p>
      </div>

      <div className="space-y-2">
        <h5 className="text-sm font-semibold text-gray-900">Category</h5>
        <p>Grocery</p>
        <p>Liquor / Drinks</p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Royal Mini Mart"
            className="h-10 w-10 rounded-full object-contain"
          />
          <p className="text-sm font-semibold text-rose-900">Royal Mini Mart</p>
        </div>
        <p className="text-[11px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce eget
          interdum lorem.
        </p>
        <p className="text-[11px]">123 Main Street, 1234 Singapore.</p>
        <p className="text-[11px]">abc@royalminimart.com</p>
        <p className="text-[11px]">(123) 456 7890</p>
      </div>
    </div>

    <div className="border-t border-rose-800 bg-rose-900 text-[11px] text-rose-50 py-3 text-center px-4">
      <span>Copyright© 2025 Royal Mini Mart. All Rights Reserved.</span>
      <span className="mx-2 text-rose-200">|</span>
      <span className="text-rose-100">Privacy Policy</span>
      <span className="mx-1 text-rose-200">|</span>
      <span className="text-rose-100">Terms and Conditions of Use</span>
    </div>
  </footer>
);

export default Footer;
