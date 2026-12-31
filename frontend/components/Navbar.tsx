"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="flex items-center justify-between bg-[#F7F7F2] shadow-md px-8 py-5">
        <h1 className="text-2xl font-bold text-[#454B3B]">SkinNova</h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            HOME
          </Link>
          <Link href="/about" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            ABOUT US
          </Link>
          <Link href="/products" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            PRODUCTS
          </Link>
          <a href="/#testimonials" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            TESTIMONIES
          </a>

          {/* Cart link with badge */}
          <Link
            href="/cart"
            className="relative text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]"
          >
            CART
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-[#454B3B] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile Right Side: Cart + Hamburger */}
        <div className="flex items-center gap-4 md:hidden">
          <Link
            href="/cart"
            onClick={() => setIsOpen(false)}
            className="relative text-sm font-medium tracking-widest text-[#454B3B]"
          >
            CART
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-[#454B3B] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            className="text-2xl text-[#454B3B]"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="flex flex-col gap-5 bg-[#F7F7F2] px-6 py-5 md:hidden border-t border-gray-200 shadow-lg">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-sm font-medium tracking-widest text-[#454B3B]">
            HOME
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-sm font-medium tracking-widest text-[#454B3B]">
            ABOUT US
          </Link>
          <Link href="/products" onClick={() => setIsOpen(false)} className="text-sm font-medium tracking-widest text-[#454B3B]">
            PRODUCTS
          </Link>
          <a href="/#testimonials" onClick={() => setIsOpen(false)} className="text-sm font-medium tracking-widest text-[#454B3B]">
            TESTIMONIES
          </a>
          <Link href="/cart" onClick={() => setIsOpen(false)} className="text-sm font-medium tracking-widest text-[#454B3B]">
            CART {totalItems > 0 && `(${totalItems})`}
          </Link>
        </nav>
      )}
    </header>
  );
}