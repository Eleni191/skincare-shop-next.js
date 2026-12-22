"use client";

import { useState } from "react";

type Expert = {
  id: number;
  name: string;
  title: string;
  specialty: string;
  clinic: string;
  image: string;
  quote: string;
  tags: string[];
};

const experts: Expert[] = [
  {
    id: 1,
    name: "Dr. Hana Tesfaye",
    title: "Board-Certified Dermatologist",
    specialty: "Acne & Oily Skin",
    clinic: "Addis Skin Clinic",
    image: "/images/doc1.png",
    quote:
      "Use a gentle salicylic acid cleanser 3–4 times a week—not twice a day. Niacinamide 5% helps control oil without stripping your skin barrier.",
    tags: ["Oily", "Acne", "Dullness"],
  },
  {
    id: 2,
    name: "Dr. Samuel Bekele",
    title: "Consultant Dermatologist",
    specialty: "Dry & Sensitive Skin",
    clinic: "Green Leaf Dermatology",
    image: "/images/doc2.png",
    quote:
      "Apply moisturizer within 60 seconds after washing while your skin is still damp. Look for ceramides, glycerin, and fragrance-free formulas.",
    tags: ["Dry", "Sensitive", "Hydration"],
  },
  {
    id: 3,
    name: "Dr. Meron Kebede",
    title: "Cosmetic Dermatologist",
    specialty: "Pigmentation & Anti-Aging",
    clinic: "Glow Medical Center",
    image: "/images/doc3.png",
    quote:
      "Sunscreen is non-negotiable—SPF 50+ every morning, even indoors near windows. Vitamin C works best in the morning under your sunscreen.",
    tags: ["Dark Spots", "Anti-Aging", "SPF"],
  },
];

export default function DermatologistAdvice() {
  const [selected, setSelected] = useState<Expert | null>(null);

  return (
    <section className="w-full bg-[#F7F7F2] py-16 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs tracking-[0.2em] text-[#899477] uppercase mb-2">
            Skinova Experts
          </p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#454B3B] tracking-wide uppercase">
            Dermatologist Advice
          </h2>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mt-3 mb-2" />
          <p className="text-xs text-gray-500 max-w-md">
            Trusted skincare tips from verified specialists to help you build a routine that works.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experts.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:border-[#899477] hover:shadow-lg"
            >
              <div>
                {/* Top: image + name */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-[#E8EBDD] overflow-hidden shrink-0">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#454B3B]">{doc.name}</h3>
                    <p className="text-[11px] text-[#899477] font-medium">{doc.title}</p>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-sm text-gray-600 leading-relaxed italic mb-4">
                  “{doc.quote}”
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {doc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-[#E8EBDD] text-[10px] font-semibold text-[#454B3B] uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-[10px] text-gray-400">{doc.clinic}</span>
                <button
                  onClick={() => setSelected(doc)}
                  className="text-xs font-semibold text-[#454B3B] hover:text-[#899477] underline"
                >
                  View profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-4 text-gray-400 hover:text-[#454B3B] text-lg"
            >
              ✕
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-[#E8EBDD] overflow-hidden shrink-0">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#454B3B]">{selected.name}</h3>
                <p className="text-xs text-[#899477]">{selected.title}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{selected.clinic}</p>
              </div>
            </div>

            <div className="bg-[#E8EBDD] rounded-xl px-3 py-2 text-xs font-semibold text-[#454B3B] mb-4 inline-block">
              Specialty: {selected.specialty}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              “{selected.quote}”
            </p>

            <p className="text-[11px] text-gray-400">
              ⓘ General skincare guidance, not a medical diagnosis. Consult a dermatologist in person for persistent skin conditions.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}