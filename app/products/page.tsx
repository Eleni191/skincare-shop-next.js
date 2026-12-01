"use client";

import { useState } from "react";

const allProducts = [
  { id: 1, name: "Cerave Hydrating Cleanser", brand: "CeraVe", category: "Cleansers", price: 4000, image: "/images/cerave.jpg" },
  { id: 2, name: "Dr. Rashel Vitamin C Serum", brand: "Dr. Rashel", category: "Serums", price: 3200, image: "/images/dr.jpg" },
  { id: 3, name: "Neutrogena Hydro Boost Water Gel", brand: "Neutrogena", category: "Moisturizers", price: 3800, image: "/images/ne.jpg" },
  { id: 4, name: "Cetaphil Moisturizing Lotion", brand: "Cetaphil", category: "Moisturizers", price: 4400, image: "/images/ce.jpg" },
  { id: 5, name: "Aveeno Daily Moisturizing Lotion", brand: "Aveeno", category: "Moisturizers", price: 3200, image: "/images/ave.jpg" },
  { id: 6, name: "The Ordinary Niacinamide 10%", brand: "The Ordinary", category: "Serums", price: 2500, image: "/images/ord.jpg" },
  { id: 7, name: "La Roche-Posay Toleriane Cleanser", brand: "La Roche-Posay", category: "Cleansers", price: 4500, image: "/images/la.jpg" },
  { id: 8, name: "Paula's Choice 2% BHA", brand: "Paula's Choice", category: "Serums", price: 5500, image: "/images/paula.jpg" },
  { id: 9, name: "Supergoop! Unseen Sunscreen", brand: "Supergoop!", category: "Sun Care", price: 3800, image: "/images/super.jpg" },
  { id: 10, name: "Kiehl's Ultra Facial Cream", brand: "Kiehl's", category: "Moisturizers", price: 6000, image: "/images/ki.jpg" },
  { id: 11, name: "Youth To The People Cleanser", brand: "YTTP", category: "Cleansers", price: 5200, image: "/images/youth.jpg" },
  { id: 12, name: "Beauty of Joseon Sunscreen", brand: "Beauty of Joseon", category: "Sun Care", price: 2900, image: "/images/beauty.jpg" },
];

export default function ProductsPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) 
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const filteredProducts = allProducts.filter((product) => {
    if (selectedCategories.length === 0) return true;
    return selectedCategories.includes(product.category);
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <main className="bg-white min-h-screen">
      
      {/* PAGE HEADER WITH UNDERLINE */}
      <div className="bg-[#E8EBDD] py-16 px-4 md:px-8 border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B] tracking-widest uppercase mb-3">
            All Products
          </h1>
          {/* Small underline */}
          <div className="h-[2px] w-24 bg-[#454B3B]/40 mb-4"></div>
          <p className="text-sm text-gray-600">Showing {currentItems.length} of {filteredProducts.length} results</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row gap-10">
        
        {/* SIDEBAR FILTERS */}
        <aside className="w-full md:w-64 shrink-0">
          
          <button 
            className="md:hidden w-full border border-gray-300 py-2 text-sm font-bold text-[#454B3B] mb-4 flex justify-between px-4"
            onClick={() => setShowFilters(!showFilters)}
          >
            <span>Filters</span>
            <span>{showFilters ? "−" : "+"}</span>
          </button>

          <div className={`${showFilters ? "block" : "hidden md:block"} space-y-8`}>
            
            {/* CATEGORY FILTER */}
            <div>
              <h3 className="text-sm font-bold text-[#454B3B] uppercase tracking-wider mb-4 border-b pb-2">Category</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                {["Cleansers", "Serums", "Moisturizers", "Sun Care"].map((cat) => (
                  <li key={cat}>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="accent-[#454B3B]" 
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryChange(cat)}
                      /> 
                      {cat}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* SKIN CONCERN FILTER */}
            <div>
              <h3 className="text-sm font-bold text-[#454B3B] uppercase tracking-wider mb-4 border-b pb-2">Skin Concern</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="accent-[#454B3B]" /> Acne & Blemishes</label></li>
                <li><label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="accent-[#454B3B]" /> Dryness</label></li>
                <li><label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="accent-[#454B3B]" /> Aging</label></li>
                <li><label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="accent-[#454B3B]" /> Dark Spots</label></li>
              </ul>
            </div>

          </div>
        </aside>

        {/* PRODUCT GRID */}
        <div className="flex-1">
          
          {currentItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 mb-4">No products found matching your filters.</p>
              <button 
                onClick={() => setSelectedCategories([])} 
                className="text-[#454B3B] underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentItems.map((product) => (
                <div key={product.id} className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-lg transition-shadow">
                  
                  <div className="relative h-[250px] bg-[#F7F7F2] overflow-hidden p-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
                    />
                  </div>

                  <div className="p-5 flex flex-col flex-grow text-center">
                    <p className="text-[10px] text-[#899477] uppercase tracking-widest mb-1">{product.brand}</p>
                    <h3 className="text-sm font-bold text-[#454B3B] mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm font-bold text-[#454B3B] mb-4">{product.price} ETB</p>
                    
                    <button className="mt-auto w-full bg-[#454B3B] text-white text-[11px] font-bold tracking-widest py-3 rounded hover:bg-[#68715B] transition-colors">
                      ADD TO CART
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12 mb-8">
              <button 
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`w-10 h-10 flex items-center justify-center border transition-colors ${currentPage === 1 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
              >
                ←
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 flex items-center justify-center border transition-colors ${currentPage === i + 1 ? 'border-[#454B3B] bg-[#454B3B] text-white' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                >
                  {i + 1}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className={`w-10 h-10 flex items-center justify-center border transition-colors ${currentPage === totalPages ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
              >
                →
              </button>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}