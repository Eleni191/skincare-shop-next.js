"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Dermatologist = {
  id: number;
  name: string;
  title: string;
  specialty: string;
  experience_years: number;
  clinic: string;
  location: string;
  image: string;
  bio: string;
  tips: string[];
  skin_types: string[];
  concerns: string[];
};

export default function DermatologistsPage() {
  const [doctors, setDoctors] = useState<Dermatologist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/v1/dermatologists")
      .then((res) => res.json())
      .then((data) => setDoctors(data.dermatologists ?? []))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#F7F7F2] py-12 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">

        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs tracking-[0.2em] text-[#899477] uppercase mb-2">
            Skinova Experts
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B]">
            Dermatologist Advice
          </h1>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mt-3 mb-3" />
          <p className="text-sm text-gray-500 max-w-xl">
            Real guidance from verified skin specialists to help you build a routine that works for your skin.
          </p>
        </div>

        {loading && (
          <p className="text-center text-gray-400 text-sm py-20">Loading experts…</p>
        )}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
              >
                {/* Top profile */}
                <div className="p-6 border-b border-gray-100 text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-[#E8EBDD] overflow-hidden mb-4">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h2 className="text-base font-bold text-[#454B3B]">{doc.name}</h2>
                  <p className="text-xs text-[#899477] font-medium mt-1">{doc.title}</p>
                  <div className="inline-block mt-3 px-3 py-1 rounded-full bg-[#E8EBDD] text-[10px] font-bold uppercase tracking-wider text-[#454B3B]">
                    {doc.specialty}
                  </div>
                  <p className="text-xs text-gray-400 mt-3">
                    {doc.experience_years}+ years experience • {doc.clinic}
                  </p>
                </div>

                {/* Bio */}
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {doc.bio}
                  </p>

                  {/* Advice tips */}
                  <div className="bg-[#F7F7F2] rounded-xl p-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#454B3B] mb-2">
                      Expert Advice
                    </h3>
                    <ul className="space-y-2">
                      {doc.tips.map((tip, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                          <span className="text-[#899477] font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-block bg-[#454B3B] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#68715B] transition-colors"
          >
            Shop Recommended Products
          </Link>
        </div>

      </div>
    </main>
  );
}