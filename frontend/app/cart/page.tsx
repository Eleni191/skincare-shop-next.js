"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } =
    useCart();

  return (
    <main className="min-h-screen bg-[#F7F7F2] py-12 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs tracking-[0.2em] text-[#899477] uppercase mb-2">
            Skinova
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B]">
            Your Cart
          </h1>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mt-3" />
        </div>

        {/* Empty state */}
        {cart.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <p className="text-gray-500 mb-6">Your cart is empty.</p>
            <Link
              href="/products"
              className="inline-block bg-[#454B3B] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#68715B] transition-colors"
            >
              Browse Products
            </Link>
          </div>
        )}

        {/* Cart items */}
        {cart.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left: Items list */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-4 items-center"
                >
                  <div className="w-20 h-20 bg-[#F7F7F2] rounded-lg overflow-hidden flex items-center justify-center shrink-0 p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-[#899477]">
                      {item.brand}
                    </p>
                    <h3 className="text-sm font-bold text-[#454B3B] truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm font-bold text-[#454B3B] mt-1">
                      {item.price} ETB
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full border border-gray-300 text-[#454B3B] hover:border-[#454B3B] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-[#454B3B]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full border border-gray-300 text-[#454B3B] hover:border-[#454B3B] transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-gray-400 hover:text-red-500 transition-colors ml-2"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-xs text-gray-400 hover:text-red-500 underline"
              >
                Clear cart
              </button>
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-6">
                <h2 className="text-xs font-bold text-[#454B3B] uppercase tracking-widest mb-4">
                  Order Summary
                </h2>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Items ({totalItems})</span>
                    <span>{totalPrice} ETB</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 mt-3 flex justify-between font-bold text-[#454B3B]">
                    <span>Total</span>
                    <span>{totalPrice} ETB</span>
                  </div>
                </div>

                <button
                  onClick={() => alert("Checkout is coming soon!")}
                  className="w-full mt-6 bg-[#454B3B] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#68715B] transition-colors"
                >
                  Proceed to Checkout
                </button>

                <Link
                  href="/products"
                  className="block text-center text-xs text-[#899477] hover:text-[#454B3B] underline mt-4"
                >
                  Continue shopping
                </Link>
              </div>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}