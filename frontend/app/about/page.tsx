import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white">
      
      {/* TOP SECTION: Centered About Us Title */}
      <div className="pt-20 pb-12 flex flex-col items-center px-4">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B] tracking-widest uppercase mb-3">
          About Us
        </h1>
        <div className="h-[2px] w-24 bg-[#454B3B]/40"></div>
      </div>

      {/* BOTTOM SECTION: Image and Text */}
      <section className="w-full pb-20 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          
          {/* LEFT: Image */}
          <div className="flex-1 w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/images/products.jpg" 
                alt="Curated skincare products" 
                className="w-full h-[300px] md:h-[400px] object-cover"
              />
            </div>
          </div>

          {/* RIGHT: Text Content */}
          <div className="flex-1">
            <p className="text-xs font-bold tracking-[0.2em] text-[#899477] uppercase mb-2">
              Why Shop With Us
            </p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#454B3B] leading-tight mb-4">
              Curated, clean skincare.
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              SkinNova was born from a simple idea: finding effective, safe skincare shouldn't be overwhelming. We carefully select top dermatologist-recommended brands that blend the best of nature and science.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Whether you are building a new routine or looking for targeted treatments, our curated collection is designed to bring out your natural glow.
            </p>

            {/* Simple Text Link */}
            <Link 
              href="/products" 
              className="inline-flex items-center gap-2 text-sm font-bold text-[#454B3B] border-b border-[#454B3B] pb-1 hover:text-[#899477] hover:border-[#899477] transition-colors"
            >
              Explore our products →
            </Link>
          </div>

        </div>
      </section>
      
    </main>
  );
}