import Link from "next/link";

export default function DermatologistsPage() {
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

        {/* Single static profile card */}
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">

            <div className="p-6 border-b border-gray-100 text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-[#E8EBDD] overflow-hidden mb-4">
                <img
                  src="/images/doc1.png"
                  alt="Dr. Hana Tesfaye"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-base font-bold text-[#454B3B]">Dr. Hana Tesfaye</h2>
              <p className="text-xs text-[#899477] font-medium mt-1">
                Board-Certified Dermatologist
              </p>
              <div className="inline-block mt-3 px-3 py-1 rounded-full bg-[#E8EBDD] text-[10px] font-bold uppercase tracking-wider text-[#454B3B]">
                Acne & Oily Skin
              </div>
              <p className="text-xs text-gray-400 mt-3">
                9+ years experience • Addis Skin Clinic
              </p>
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Specializes in acne management, oily skin control, and barrier-friendly routines for teenagers and adults.
              </p>

              <div className="bg-[#F7F7F2] rounded-xl p-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#454B3B] mb-2">
                  Expert Advice
                </h3>
                <ul className="space-y-2">
                  <li className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-[#899477] font-bold">•</span>
                    <span>Use a gentle salicylic acid cleanser 3–4 times a week — not twice a day.</span>
                  </li>
                  <li className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-[#899477] font-bold">•</span>
                    <span>Niacinamide 5% helps regulate oil without stripping your barrier.</span>
                  </li>
                  <li className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-[#899477] font-bold">•</span>
                    <span>Never skip moisturizer, even if your skin feels oily.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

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