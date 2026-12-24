"use client";

import { useState } from "react";
import Link from "next/link";


type Product = {
  id: number;
  name: string;
  brand: string;
  description: string;
  price: number;
  image: string;
  product_type: string;
  skin_types: string[];
  concerns: string[];
};

const products: Product[] = [
  {
    id: 1,
    name: "Cerave Hydrating Cleanser",
    brand: "CeraVe",
    description: "Gentle daily cleanser",
    price: 4000,
    image: "/images/cerave.jpg",
    product_type: "cleanser",
    skin_types: ["dry", "normal", "sensitive"],
    concerns: ["dryness", "sensitivity"],
  },
  {
    id: 2,
    name: "Dr. Rashel Vitamin C Serum",
    brand: "Dr. Rashel",
    description: "Brightening & Anti-Aging Face vitamin C",
    price: 3200,
    image: "/images/dr.jpg",
    product_type: "serum",
    skin_types: ["oily", "combination", "normal"],
    concerns: ["pigmentation", "dullness", "aging"],
  },
  {
    id: 3,
    name: "Neutrogena Hydro Boost Water Gel",
    brand: "Neutrogena",
    description: "Refreshing water gel hydration.",
    price: 3800,
    image: "/images/ne.jpg",
    product_type: "moisturizer",
    skin_types: ["oily", "combination", "normal"],
    concerns: ["dryness", "dullness"],
  },
  {
    id: 4,
    name: "Cetaphil Moisturizing Lotion",
    brand: "Cetaphil",
    description: "Lightweight daily hydration.",
    price: 4400,
    image: "/images/ce.jpg",
    product_type: "moisturizer",
    skin_types: ["dry", "sensitive", "normal"],
    concerns: ["dryness", "sensitivity"],
  },
  {
    id: 5,
    name: "Aveeno Daily Moisturizing Lotion",
    brand: "Aveeno",
    description: "Light daily hydration for soft, smooth skin.",
    price: 3200,
    image: "/images/ave.jpg",
    product_type: "moisturizer",
    skin_types: ["dry", "sensitive", "normal"],
    concerns: ["dryness", "sensitivity", "aging"],
  },
  {
    id: 6,
    name: "La Roche-Posay Effaclar Purifying Foaming Gel",
    brand: "La Roche-Posay",
    description: "Purifying cleanser for oily and acne-prone skin.",
    price: 4500,
    image: "/images/laroche.png",
    product_type: "cleanser",
    skin_types: ["oily", "combination"],
    concerns: ["acne", "dullness"],
  },
  {
    id: 7,
    name: "The Ordinary Salicylic Acid 2% Solution",
    brand: "The Ordinary",
    description: "Targets blemishes and unclogs pores.",
    price: 2800,
    image: "/images/ord.png",
    product_type: "serum",
    skin_types: ["oily"],
    concerns: ["dullness"],
  },
  {
    id: 8,
    name: "Paula's Choice 2% BHA Liquid Exfoliant",
    brand: "Paula's Choice",
    description: "Gentle exfoliant for clear, smooth skin.",
    price: 5200,
    image: "/images/ne.jpg",
    product_type: "toner",
    skin_types: ["oily", "combination", "normal"],
    concerns: ["acne", "pigmentation"],
  },
  {
    id: 9,
    name: "COSRX Advanced Snail 96 Mucin Power Essence",
    brand: "COSRX",
    description: "Hydrating essence that soothes and repairs skin.",
    price: 2400,
    image: "/images/essence.png",
    product_type: "essence",
    skin_types: ["normal", "dry", "sensitive"],
    concerns: ["sensitivity", "dryness"],
  },
  {
    id: 10,
    name: "Olay Regenerist Micro-Sculpting Cream",
    brand: "Olay",
    description: "Anti-aging moisturizer with hyaluronic acid.",
    price: 6000,
    image: "/images/olay.png",
    product_type: "moisturizer",
    skin_types: ["normal", "dry"],
    concerns: ["aging"],
  },
  {
    id: 11,
    name: "Simple Refreshing Facial Wash",
    brand: "Simple",
    description: "Fragrance-free cleanser for sensitive skin.",
    price: 2200,
    image: "/images/simple.png",
    product_type: "cleanser",
    skin_types: ["sensitive", "normal"],
    concerns: ["sensitivity"],
  },
  {
    id: 12,
    name: "Beauty of Joseon Relief Sun SPF50+",
    brand: "Beauty of Joseon",
    description: "Lightweight daily sunscreen with rice and probiotics.",
    price: 4500,
    image: "/images/spf.png",
    product_type: "sunscreen",
    skin_types: ["normal", "dry", "sensitive", "combination"],
    concerns: ["pigmentation", "aging", "dryness"],
  },
  {
    id: 13,
    name: "Differin Daily Cleanser",
    brand: "Differin",
    description: "Gentle daily cleanser for acne-prone skin",
    price: 3600,
    image: "/images/diff.png",
    product_type: "cleanser",
    skin_types: ["oily", "combination"],
    concerns: ["acne"],
  },
  {
    id: 14,
    name: "Supergoop! Unseen Sunscreen SPF 40",
    brand: "Supergoop!",
    description: "Weightless, invisible gel sunscreen with a primer finish.",
    price: 5200,
    image: "/images/supergoop.png",
    product_type: "sunscreen",
    skin_types: ["oily", "combination", "normal"],
    concerns: ["aging", "dullness"],
  },
  {
    id: 15,
    name: "La Roche-Posay Anthelios UVMune 400 SPF50+",
    brand: "La Roche-Posay",
    description: "High-protection fluid sunscreen for sensitive skin.",
    price: 4800,
    image: "/images/anthelios.png",
    product_type: "sunscreen",
    skin_types: ["dry", "sensitive", "normal"],
    concerns: ["pigmentation", "aging", "sensitivity"],
  },
];

const skinTypeOptions = [
  { label: "All", value: "all" },
  { label: "Oily", value: "oily" },
  { label: "Dry", value: "dry" },
  { label: "Combination", value: "combination" },
  { label: "Normal", value: "normal" },
  { label: "Sensitive", value: "sensitive" },
];

const productTypes = [
  { label: "Cleanser", value: "cleanser", sub: "Wash" },
  { label: "Serum", value: "serum", sub: "Treatment" },
  { label: "Moisturizer", value: "moisturizer", sub: "Hydration" },
  { label: "Sunscreen", value: "sunscreen", sub: "SPF Protection" },
  { label: "Toner", value: "toner", sub: "Balance" },
  { label: "Essence", value: "essence", sub: "Repair" },
];

const concerns = [
  { label: "Acne", value: "acne", sub: "Blemishes" },
  { label: "Anti-Aging", value: "aging", sub: "Fine Lines" },
  { label: "Dryness", value: "dryness", sub: "Hydration" },
  { label: "Dark Spots", value: "pigmentation", sub: "Brightening" },
  { label: "Sensitive", value: "sensitivity", sub: "Soothing" },
  { label: "Dullness", value: "dullness", sub: "Glow" },
];

export default function ProductsPage() {
  const [selectedSkinType, setSelectedSkinType] = useState("all");
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);

 

  const toggleProductType = (value: string) => {
    setSelectedProductTypes((prev) =>
      prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
    );
  };

  const toggleConcern = (value: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  const filteredProducts = products.filter((product) => {
    const matchesSkinType =
      selectedSkinType === "all" || product.skin_types.includes(selectedSkinType);

    const matchesType =
      selectedProductTypes.length === 0 ||
      selectedProductTypes.includes(product.product_type);

    const matchesConcern =
      selectedConcerns.length === 0 ||
      selectedConcerns.some((c) => product.concerns.includes(c));

    return matchesSkinType && matchesType && matchesConcern;
  });

  return (
    <main className="min-h-screen bg-[#F7F7F2] py-12 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">

        <div className="flex flex-col items-center text-center mb-6">
          <p className="text-xs tracking-[0.2em] text-[#899477] uppercase mb-2">
            Skinova Catalog
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B]">
            {selectedSkinType === "all"
              ? "All Products"
              : `Recommended for ${selectedSkinType} skin`}
          </h1>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mt-3 mb-2" />
          <Link href="/quiz" className="text-sm text-[#454B3B] underline hover:text-[#899477]">
            Take quiz
          </Link>
        </div>

    
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skinTypeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedSkinType(opt.value)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                selectedSkinType === opt.value ? "bg-[#454B3B] text-white"
                  : "bg-white text-[#454B3B] border border-[#454B3B]/20 hover:border-[#454B3B]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
         
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-xs font-bold text-[#454B3B] uppercase tracking-widest mb-4">
                Product Type
              </h3>
              <div className="space-y-3">
                {productTypes.map((t) => (
                  <label key={t.value} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProductTypes.includes(t.value)}
                      onChange={() => toggleProductType(t.value)}
                      className="mt-1 w-4 h-4 accent-[#454B3B]"
                    />
                    <span className="flex flex-col">
                      <span className="text-sm text-[#454B3B] font-medium">{t.label}</span>
                      <span className="text-[10px] text-gray-400 uppercase">{t.sub}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-xs font-bold text-[#454B3B] uppercase tracking-widest mb-4">
                Skin Concerns
              </h3>
              <div className="space-y-3">
                {concerns.map((c) => (
                  <label key={c.value} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedConcerns.includes(c.value)}
                      onChange={() => toggleConcern(c.value)}
                      className="mt-1 w-4 h-4 accent-[#454B3B]"
                    />
                    <span className="flex flex-col">
                      <span className="text-sm text-[#454B3B] font-medium">{c.label}</span>
                      <span className="text-[10px] text-gray-400 uppercase">{c.sub}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-20">
                No products matched these filters yet.
              </p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow text-center">
                      <h3 className="text-xs font-bold text-[#454B3B] mb-1">
                        {product.name}
                      </h3>
                      <p className="text-[10px] text-gray-500 mb-2">
                        {product.description}
                      </p>
                      <p className="text-sm font-bold text-[#454B3B] mb-3">
                        {product.price} ETB
                      </p>
                      <button
                        
                        className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B]"
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}