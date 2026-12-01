function Promotion() {
    return(
<section className="w-full bg-[#F7F7F2] pb-10 px-4 md:px-8">
  <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

    {/* Left: Promo */}
    <div className="bg-[#E6EADD] rounded-xl px-6 py-6 md:px-8 flex items-center justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold text-[#68715B] uppercase tracking-widest mb-1">
          Limited Time Offer
        </p>
        <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#454B3B] leading-none">
          20% <span className="text-xl md:text-2xl font-medium">off</span>
        </h3>
        <p className="text-xs text-[#454B3B]/70 mt-1">on your first Skinova order</p>
      </div>

      <button className="shrink-0 bg-[#454B3B] text-white text-xs font-semibold tracking-wider px-6 py-2.5 rounded-full hover:bg-[#68715B] transition-colors">
        SHOP NOW
      </button>
    </div>

    {/* Right: Text only */}
    <div className="bg-white rounded-xl px-6 py-6 md:px-8 flex flex-col justify-center">
      <p className="text-[11px] font-semibold text-[#899477] uppercase tracking-widest mb-1">
        Why Skinova
      </p>
      <h3 className="text-xl md:text-2xl font-serif font-bold text-[#454B3B] mb-1">
        Skincare you can trust, delivered to your door
      </h3>
      <p className="text-sm text-[#454B3B]/70">
        Authentic products, gentle formulas, and fast delivery.
      </p>
    </div>

  </div>
</section>

    );
}
export default Promotion;