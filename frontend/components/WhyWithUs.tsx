import Link from "next/link";
function WhyWithUs() {
    return (
        <>
        <section className="w-full bg-white py-12 px-4 md:px-8 border-t border-gray-100">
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
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              We carefully select top dermatologist-recommended brands. From building a new routine to targeted treatments, SkinNova brings nature and science straight to your door.
            </p>

            {/* Simple Text Link */}
            <a 
             
              className="inline-flex items-center gap-2 text-sm font-bold text-[#454B3B] border-b border-[#454B3B] pb-1 hover:text-[#899477] hover:border-[#899477] transition-colors"
            >
              Our standards →
            </a>
          </div>

        </div>
      </section>
        </>
    );
}
export default WhyWithUs;