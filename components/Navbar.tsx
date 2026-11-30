"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen]=useState(false);

  return (
    <header className="sticky top-0">
      <div className="  flex items-center justify-between bg-[#F7F7F2] shadow-md px-8 py-5">

        <h1 className="text-2xl font-bold text-[#454B3B]">
          SkinNova
        </h1>

        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
    HOME
  </Link>

          <Link href="/about" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            ABOUT US
          </Link>

          <Link href="/products" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            PRODUCTS
          </Link>

          <Link href="/shop" className="text-sm font-medium tracking-widest text-[#454B3B] hover:text-[#899477]">
            SHOP
          </Link>
        </nav>

<button className="md:hidden text-2xl text-[#454B3B]"
onClick={()=>setIsOpen(!isOpen)}> ☰</button>
  </div>
{isOpen && (
     <nav className="flex flex-col gap-5 bg-[#F7F7F2] px-6 py-5 md:hidden">

    <Link href="/" onClick={()=>setIsOpen(false)}>HOME</Link>
    <Link href="/about" onClick={()=>setIsOpen(false)}>ABOUT US</Link>
    <Link href="/products" onClick={()=>setIsOpen(false)}>PRODUCTS</Link>
    <Link href="/shop" onClick={()=>setIsOpen(false)}>SHOP</Link>

  </nav>
)}

    
    </header>
  );
}
