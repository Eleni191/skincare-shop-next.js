"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="flex items-center justify-between bg-[#F7F7F2] shadow-md px-8 py-5">
        <h1 className="text-2xl font-bold text-[#454B3B]">SkinNova</h1>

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
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <button
            className="flex flex-col justify-center gap-1 w-7 h-7"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="w-7 h-0.5 bg-[#454B3B] rounded-full"></span>
            <span className="w-7 h-0.5 bg-[#454B3B] rounded-full"></span>
            <span className="w-7 h-0.5 bg-[#454B3B] rounded-full"></span>
          </button>
        </div>
      </div>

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
        </nav>
      )}
    </header>
  );
}