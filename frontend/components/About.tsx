import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen">
      
      {/* 1. HERO SECTION FOR ABOUT PAGE */}
      <section className="bg-[#E8EBDD] py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#454B3B] mb-4">
          Our Story
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover the passion behind SkinNova and our commitment to clean, effective skincare.
        </p>
      </section>

      {/* 2. FULL BRAND STORY */}
      <section className="max-w-4xl mx-auto py-16 px-4 md:px-8 text-center">
        <h2 className="text-2xl font-serif font-bold text-[#454B3B] mb-6">How it all started</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          SkinNova was founded with a simple mission: to make finding the right skincare easy and transparent. We were tired of overwhelming ingredient lists and confusing marketing. 
        </p>
        <p className="text-gray-600 leading-relaxed">
          We decided to create a place where you can find only the best, dermatologist-tested products from a variety of trusted brands. Whether you have dry skin, sensitive skin, or just want that natural glow, we've curated the perfect selection for you.
        </p>
      </section>

      {/* 3. CTA TO SHOP */}
      <section className="text-center pb-20">
        <Link 
          href="/shop" 
          className="inline-block bg-[#454B3B] text-white px-8 py-3 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-[#68715B] transition-colors"
        >
          Shop Our Collection
        </Link>
      </section>

    </main>
  );
}