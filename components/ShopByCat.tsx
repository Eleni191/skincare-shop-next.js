import Link from "next/link";
function ShopByCat() {
    return(
        <>
        <section className="w-full pt-16 pb-16">
  <div className="max-w-[1600px] mx-auto px-4 md:px-8">
    
    {/* HEADER: Centered Title with small underline */}
    <div className="flex flex-col items-center mb-10">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#454B3B] tracking-widest uppercase mb-3">
        Shop By Category
      </h2>
      {/* Small underline */}
      <div className="h-[2px] w-24 bg-[#454B3B]/40"></div>
    </div>

    {/* 6 in one row on desktop */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
      
      {/* Card 1 */}
      <div className="flex flex-col bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm">
        <div className="h-[200px] md:h-[260px] overflow-hidden bg-[#F7F7F2]">
          <img src="/images/cleanser.jpg" alt="Cleansers" className="w-full h-full object-cover" />
        </div>
        <div className="py-4 text-center border-t border-gray-100">
          <span className="text-[11px] font-bold text-[#454B3B] tracking-wider">CLEANSERS</span>
        </div>
      </div>

      {/* Card 2 */}
      <div className="flex flex-col bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm">
        <div className="h-[200px] md:h-[260px] overflow-hidden bg-[#F7F7F2]">
          <img src="/images/serum.jpg" alt="Serums" className="w-full h-full object-cover" />
        </div>
        <div className="py-4 text-center border-t border-gray-100">
          <span className="text-[11px] font-bold text-[#454B3B] tracking-wider">SERUMS</span>
        </div>
      </div>

      {/* Card 3 */}
      <div className="flex flex-col bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm">
        <div className="h-[200px] md:h-[260px] overflow-hidden bg-[#F7F7F2]">
          <img src="/images/moisturizer.jpg" alt="Moisturizers" className="w-full h-full object-cover" />
        </div>
        <div className="py-4 text-center border-t border-gray-100">
          <span className="text-[11px] font-bold text-[#454B3B] tracking-wider">MOISTURIZERS</span>
        </div>
      </div>

      {/* Card 4 */}
      <div className="flex flex-col bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm">
        <div className="h-[200px] md:h-[260px] overflow-hidden bg-[#F7F7F2]">
          <img src="/images/suncare.jpg" alt="Sun Care" className="w-full h-full object-cover" />
        </div>
        <div className="py-4 text-center border-t border-gray-100">
          <span className="text-[11px] font-bold text-[#454B3B] tracking-wider">SUN CARE</span>
        </div>
      </div>

      {/* Card 5 */}
      <div className="flex flex-col bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm">
        <div className="h-[200px] md:h-[260px] overflow-hidden bg-[#F7F7F2]">
          <img src="/images/toner.jpg" alt="Toners" className="w-full h-full object-cover" />
        </div>
        <div className="py-4 text-center border-t border-gray-100">
          <span className="text-[11px] font-bold text-[#454B3B] tracking-wider">TONERS</span>
        </div>
      </div>

      {/* Card 6 */}
      <div className="flex flex-col bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm">
        <div className="h-[200px] md:h-[260px] overflow-hidden bg-[#F7F7F2]">
          <img src="/images/mask.jpg" alt="Face Masks" className="w-full h-full object-cover" />
        </div>
        <div className="py-4 text-center border-t border-gray-100">
          <span className="text-[11px] font-bold text-[#454B3B] tracking-wider">FACE MASKS</span>
        </div>
      </div>

    </div>

    {/* LINK BELOW THE CARDS (Aligned to the Right) */}
    <div className="flex justify-end mt-6">
      <Link 
        href="/products" 
        className="text-[11px] font-medium text-[#454B3B] tracking-wide hover:text-[#899477] transition-colors flex items-center gap-1"
      >
        go to all products →
      </Link>
    </div>

  </div>
</section>

        </>
    );
}
export default ShopByCat;