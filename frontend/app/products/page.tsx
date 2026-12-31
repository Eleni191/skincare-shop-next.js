"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

type Product = {
  id: number;
  name: string;
  brand: string;
  description: string;
  price: number;
  image: string;
};

const skinTypeLabels: Record<string, string> = {
  oily: "Oily Skin",
  dry: "Dry Skin",
  combination: "Combination Skin",
  normal: "Normal Skin",
  sensitive: "Sensitive Skin",
};

const skinTypeOptions: { label: string; value: string | null }[] = [
  { label: "All", value: null },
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

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const skinType = searchParams.get("skin_type");
  const productTypeParam = searchParams.get("product_type") ?? "";
  const concernParam = searchParams.get("concern") ?? "";
  const searchParam = searchParams.get("search") ?? "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState(searchParam);
  const { addToCart } = useCart();

  useEffect(() => {
    setSearchInput(searchParam);
  }, [searchParam]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (skinType) params.set("skin_type", skinType);
    if (productTypeParam) params.set("product_type", productTypeParam);
    if (concernParam) params.set("concern", concernParam);
    if (searchParam) params.set("search", searchParam);

    const query = params.toString();
   const url = `https://skinova-backend-pqep.onrender.com/api/v1/products${query ? `?${query}` : ""}`;

    setLoading(true);
    setError(null);

    fetch(url)
      .then(async (res) => {
        if (!res.ok) throw new Error(`Backend returned ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProducts(data.products ?? []);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setError("Could not load products. Make sure Laravel is running on port 8000.");
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, [skinType, productTypeParam, concernParam, searchParam]);

  const buildUrl = (
    nextSkinType: string | null,
    nextProductTypes: string,
    nextConcerns: string,
    nextSearch: string
  ) => {
    const params = new URLSearchParams();
    if (nextSkinType) params.set("skin_type", nextSkinType);
    if (nextProductTypes) params.set("product_type", nextProductTypes);
    if (nextConcerns) params.set("concern", nextConcerns);
    if (nextSearch) params.set("search", nextSearch);
    const qs = params.toString();
    return `/products${qs ? `?${qs}` : ""}`;
  };

  const selectedProductTypes = productTypeParam ? productTypeParam.split(",") : [];
  const selectedConcerns = concernParam ? concernParam.split(",") : [];

  const handleSkinType = (value: string | null) => {
    router.push(buildUrl(value, productTypeParam, concernParam, searchParam));
  };

  const toggleProductType = (value: string) => {
    const next = selectedProductTypes.includes(value)
      ? selectedProductTypes.filter((t) => t !== value)
      : [...selectedProductTypes, value];
    router.push(buildUrl(skinType, next.join(","), concernParam, searchParam));
  };

  const toggleConcern = (value: string) => {
    const next = selectedConcerns.includes(value)
      ? selectedConcerns.filter((c) => c !== value)
      : [...selectedConcerns, value];
    router.push(buildUrl(skinType, productTypeParam, next.join(","), searchParam));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildUrl(skinType, productTypeParam, concernParam, searchInput.trim()));
  };

  const heading = skinType
    ? `Recommended for ${skinTypeLabels[skinType] ?? skinType}`
    : "All Products";

  return (
    <main className="min-h-screen bg-[#F7F7F2] py-12 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">

        <div className="flex flex-col items-center text-center mb-6">
          <p className="text-xs tracking-[0.2em] text-[#899477] uppercase mb-2">
            Skinova Catalog
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B]">
            {heading}
          </h1>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mt-3 mb-2" />
          {skinType && (
            <p className="text-sm text-gray-500">
              Matched to your quiz result.{" "}
              <Link href="/quiz" className="text-[#454B3B] underline hover:text-[#899477]">
                Take quiz
              </Link>
            </p>
          )}
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearchSubmit} className="max-w-md mx-auto mb-6">
          <div className="flex items-center bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm focus-within:border-[#454B3B] transition-colors">
            <svg
              className="w-4 h-4 text-gray-400 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search products or brands…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-[#454B3B] placeholder-gray-400"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  router.push(buildUrl(skinType, productTypeParam, concernParam, ""));
                }}
                className="text-gray-400 hover:text-[#454B3B] text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {/* Skin Type Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skinTypeOptions.map((opt) => {
            const isActive = (skinType ?? null) === opt.value;
            return (
              <button
                key={opt.label}
                onClick={() => handleSkinType(opt.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? "bg-[#454B3B] text-white"
                    : "bg-white text-[#454B3B] border border-[#454B3B]/20 hover:border-[#454B3B]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            {/* Product Types */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-xs font-bold text-[#454B3B] uppercase tracking-widest mb-4">
                Product Type
              </h3>
              <div className="space-y-3">
                {productTypes.map((t) => {
                  const checked = selectedProductTypes.includes(t.value);
                  return (
                    <label
                      key={t.value}
                      className="flex items-start gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleProductType(t.value)}
                        className="mt-1 w-4 h-4 accent-[#454B3B] rounded border-gray-300 cursor-pointer"
                      />
                      <span className="flex flex-col">
                        <span className="text-sm text-[#454B3B] font-medium group-hover:text-[#68715B]">
                          {t.label}
                        </span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                          {t.sub}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Skin Concerns */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-xs font-bold text-[#454B3B] uppercase tracking-widest mb-4">
                Skin Concerns
              </h3>
              <div className="space-y-3">
                {concerns.map((c) => {
                  const checked = selectedConcerns.includes(c.value);
                  return (
                    <label
                      key={c.value}
                      className="flex items-start gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleConcern(c.value)}
                        className="mt-1 w-4 h-4 accent-[#454B3B] rounded border-gray-300 cursor-pointer"
                      />
                      <span className="flex flex-col">
                        <span className="text-sm text-[#454B3B] font-medium group-hover:text-[#68715B]">
                          {c.label}
                        </span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                          {c.sub}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {loading && (
              <p className="text-center text-gray-400 text-sm py-20">Loading products…</p>
            )}

            {!loading && error && (
              <div className="text-center py-20">
                <p className="text-red-400 text-sm mb-2">{error}</p>
                <p className="text-xs text-gray-400">
                  Check that your Laravel server is running (`php artisan serve`).
                </p>
              </div>
            )}

            {!loading && !error && products.length === 0 && (
              <p className="text-center text-gray-400 text-sm py-20">
                No products matched these filters yet.
              </p>
            )}

            {!loading && !error && products.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="group flex flex-col bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-[200px] bg-[#F7F7F2] overflow-hidden p-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow text-center">
                      <h3 className="text-xs font-bold text-[#454B3B] mb-1">
                        {product.name}
                      </h3>
                      <p className="text-[10px] text-gray-500 mb-2">
                        {product.description}
                      </p>

                      <div className="flex items-center justify-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-3 h-3 text-orange-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>

                      <p className="text-sm font-bold text-[#454B3B] mb-3">
                        {product.price} ETB
                      </p>

                      <button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            brand: product.brand,
                          })
                        }
                        className="mt-auto w-full bg-[#454B3B] text-white text-[10px] font-bold tracking-widest py-2 rounded hover:bg-[#68715B] transition-colors"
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

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F7F2]" />}>
      <ProductsContent />
    </Suspense>
  );
}