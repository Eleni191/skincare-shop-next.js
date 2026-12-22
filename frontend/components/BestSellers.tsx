"use client";
import Link from "next/link";
import { useCart } from "./CartContext";

function BestSellers() {
  const { addToCart } = useCart();

  return (
    <section className="w-full bg-[#F7F7F2] py-16 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#454B3B] tracking-widest uppercase">
            Bestsellers
          </h2>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mt-3 mb-2" aria-hidden="true" />
          <p className="text-xs text-gray-500">Loved by thousands</p>
        </div>
<div className="flex items-center justify-center gap-3 mb-6 text-sm">
  <span className="text-gray-500">Not sure what suits your skin?</span>
  <Link href="/quiz" className="text-[#454B3B] font-bold border-b border-[#454B3B] hover:text-[#899477]">
    Take the quiz →
  </Link>
</div>
        {/* 5-Column Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          
          {/* Product 1 */}
          <div className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
            <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
              <img 
                src="/images/cerave.jpg" 
                alt="Cerave Hydrating Cleanser" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
              <h3 className="text-xs font-bold text-[#454B3B] mb-1">Cerave Hydrating Cleanser</h3>
              <p className="text-[10px] text-gray-500 mb-2">Gentle daily cleanser</p>
              
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm font-bold text-[#454B3B] mb-3">4000 ETB</p>
              
              {/* CONNECTED BUTTON */}
              <button 
                onClick={() => addToCart({ 
                  id: 1, 
                  name: "Cerave Hydrating Cleanser", 
                  price: 4000, 
                  image: "/images/cerave.jpg",
                  brand: "CeraVe"
                })}
                className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B] transition-colors"
              >
                ADD TO CART
              </button>
            </div>
          </div>

          {/* Product 2 */}
          <div className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
            <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
              <img 
                src="/images/dr.jpg" 
                alt="Dr. Rashel Vitamin C Serum" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
              <h3 className="text-xs font-bold text-[#454B3B] mb-1">Dr. Rashel Vitamin C Serum</h3>
              <p className="text-[10px] text-gray-500 mb-2">Brightening & Anti-Aging Face vitamin C</p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-bold text-[#454B3B] mb-3">3200 ETB</p>
              
              {/* CONNECTED BUTTON */}
              <button 
                onClick={() => addToCart({ 
                  id: 2, 
                  name: "Dr. Rashel Vitamin C Serum", 
                  price: 3200, 
                  image: "/images/dr.jpg",
                  brand: "Dr. Rashel"
                })}
                className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B] transition-colors"
              >
                ADD TO CART
              </button>
            </div>
          </div>

          {/* Product 3 */}
          <div className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
            <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
              <img 
                src="/images/ne.jpg" 
                alt="Neutrogena Hydro Boost Water Gel" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
              <h3 className="text-xs font-bold text-[#454B3B] mb-1">Neutrogena Hydro Boost Water Gel</h3>
              <p className="text-[10px] text-gray-500 mb-2">Refreshing water gel hydration.</p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-bold text-[#454B3B] mb-3">3800 ETB</p>
              
              {/* CONNECTED BUTTON */}
              <button 
                onClick={() => addToCart({ 
                  id: 3, 
                  name: "Neutrogena Hydro Boost Water Gel", 
                  price: 3800, 
                  image: "/images/ne.jpg",
                  brand: "Neutrogena"
                })}
                className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B] transition-colors"
              >
                ADD TO CART
              </button>
            </div>
          </div>

          {/* Product 4 */}
          <div className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
            <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
              <img 
                src="/images/ce.jpg" 
                alt="Cetaphil Moisturizing Lotion" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
              <h3 className="text-xs font-bold text-[#454B3B] mb-1">Cetaphil Moisturizing Lotion</h3>
              <p className="text-[10px] text-gray-500 mb-2">Lightweight daily hydration.</p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-bold text-[#454B3B] mb-3">4400 ETB</p>
              
              {/* CONNECTED BUTTON */}
              <button 
                onClick={() => addToCart({ 
                  id: 4, 
                  name: "Cetaphil Moisturizing Lotion", 
                  price: 4400, 
                  image: "/images/ce.jpg",
                  brand: "Cetaphil"
                })}
                className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B] transition-colors"
              >
                ADD TO CART
              </button>
            </div>
          </div>

          {/* Product 5 */}
          <div className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
            <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
              <img 
                src="/images/ave.jpg" 
                alt="Aveeno Daily Moisturizing Lotion" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
              <h3 className="text-xs font-bold text-[#454B3B] mb-1">Aveeno Daily Moisturizing Lotion</h3>
              <p className="text-[10px] text-gray-500 mb-2">Light daily hydration for soft, smooth skin.</p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-bold text-[#454B3B] mb-3">3200 ETB</p>
              
              {/* CONNECTED BUTTON */}
              <button 
                onClick={() => addToCart({ 
                  id: 5, 
                  name: "Aveeno Daily Moisturizing Lotion", 
                  price: 3200, 
                  image: "/images/ave.jpg",
                  brand: "Aveeno"
                })}
                className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B] transition-colors"
              >
                ADD TO CART
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default BestSellers;