function Testimonies() {
  return (
    <section id="testimonials" className="w-full bg-[#F7F7F2] pb-12 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-8">
          <p className="text-[11px] font-semibold text-[#899477] uppercase tracking-widest mb-1">
            Testimonials
          </p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#454B3B]">
            Loved by our customers
          </h2>
          <div className="w-12 h-0.5 bg-[#899477] rounded-full mx-auto mt-3" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: "Selam T.",
              skinType: "Oily Skin",
              text: "I took the quiz and it recommended products based on my oily skin type. It really helped me stop guessing and finally understand what my skin actually needs.",
            },
            {
              name: "Hana M.",
              skinType: "Dry Skin",
              text: "Finding out my skin type made shopping so much easier. I got a cleanser and moisturizer that actually match my dry skin, and my face feels soft without flaking.",
            },
            {
              name: "Liya A.",
              badge: "Fast Delivery",
              text: "I found the exact product I was looking for, ordered from home, and it arrived at my door fast. Easy, reliable, and no need to shop around.",
            },
          ].map((t) => (
            <div key={t.name} className="bg-white rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[#C48461] text-sm tracking-widest" aria-label="5 out of 5 stars">
                    ★★★★★
                  </p>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E6EADD] text-[10px] font-semibold text-[#454B3B] uppercase tracking-wider">
                    {t.skinType ?? t.badge}
                  </span>
                </div>
                <p className="text-sm text-[#454B3B]/80 leading-relaxed mb-5">
                  “{t.text}”
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E6EADD] text-[#454B3B] text-sm font-bold flex items-center justify-center">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#454B3B] leading-tight">{t.name}</p>
                  <p className="text-xs text-[#899477]">Verified buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonies;