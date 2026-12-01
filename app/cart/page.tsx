"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  // Bring in the basket data, the remove function, and the total
  const { cart, removeFromCart, cartTotal } = useCart();

  // If the cart is empty, show an empty state
  if (cart.length === 0) {
    return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F7F7F2] px-4">
        <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <h1 className="text-2xl font-serif font-bold text-[#454B3B] mb-4">Your cart is empty</h1>
        <Link href="/products" className="bg-[#454B3B] text-white text-xs font-bold tracking-widest px-8 py-3 rounded hover:bg-[#68715B] transition-colors">
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-white min-h-screen py-16 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Page Title */}
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B] tracking-widest uppercase mb-3">
            Shopping Cart
          </h1>
          <div className="h-[2px] w-24 bg-[#454B3B]/40"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* LEFT: List of Items */}
          <div className="flex-1">
            <div className="border-t border-gray-200">
              
              {cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex items-center gap-6 py-6 border-b border-gray-200">
                  
                  {/* Image */}
                  <div className="w-24 h-24 bg-[#F7F7F2] rounded p-2 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <p className="text-[10px] text-[#899477] uppercase tracking-widest mb-1">{item.brand}</p>
                    <h3 className="text-sm font-bold text-[#454B3B] mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.price} ETB</p>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="bg-[#F7F7F2] p-8 rounded-xl">
              <h2 className="text-lg font-serif font-bold text-[#454B3B] mb-6 border-b border-gray-300 pb-4">Order Summary</h2>
              
              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Subtotal</span>
                <span>{cartTotal} ETB</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              
              <div className="flex justify-between text-base font-bold text-[#454B3B] border-t border-gray-300 pt-4 mb-8">
                <span>Total</span>
                <span>{cartTotal} ETB</span>
              </div>

              <button className="w-full bg-[#454B3B] text-white text-xs font-bold tracking-widest py-4 rounded hover:bg-[#68715B] transition-colors mb-4">
                PROCEED TO CHECKOUT
              </button>
              
              <Link href="/products" className="block text-center text-xs text-gray-500 hover:text-[#454B3B] underline underline-offset-4">
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}