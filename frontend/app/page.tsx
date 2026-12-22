import Link from "next/link";
import ShopByCat from "@/components/ShopByCat";
import WhyWithUs from "@/components/WhyWithUs";
import BestSellers from "@/components/BestSellers";
import Testimonies from "@/components/Testimonies";
import Promotion from "@/components/Promotion";
import DermatologistAdvice from "@/components/DermatologistAdvice";
function Home() {
  return (
    <main>
      
      {/* 1. HERO SECTION (bg-[#E8EBDD]) */}
      <section className="min-h-[85vh] flex flex-col md:flex-row items-center gap-12 bg-[#E8EBDD] px-8 pt-16 pb-32">
        
        {/* TEXT */}
        <div className="flex-1">
          <p className="text-sm tracking-widest text-[#68715B]">WELCOME TO SKINNOVA</p>
          <h1 className="text-5xl font-serif font-bold text-[#454B3B] mt-2 leading-tight">
            Your Skin, <br />Your Natural Glow.
          </h1>
          <p className="text-lg text-gray-600 mt-5">
            Discover skincare that brings out your natural beauty.
          </p>
         <div className="flex flex-wrap gap-4 mt-6">
  <Link href="/products" className="bg-[#454B3B] text-white px-8 py-3 rounded-lg hover:bg-[#68715B] transition-colors">
    Shop Now
  </Link>
  <Link
    href="/quiz"
    className="border border-[#454B3B] text-[#454B3B] px-8 py-3 rounded-lg hover:bg-[#454B3B] hover:text-white transition-colors"
  >
    Find Your Skin Type
  </Link>
</div>

          <div className="flex flex-wrap items-center gap-6 mt-8">
            <p className="text-xs font-semibold text-[#454B3B]">CLEAN<br />INGREDIENTS</p>
            <p className="text-xs font-semibold text-[#454B3B]">CLINICALLY<br />TESTED</p>
            <p className="text-xs font-semibold text-[#454B3B]">SUITABLE FOR<br />SENSITIVE SKIN</p>
          </div>
        </div>

        {/* IMAGE */}
        <div className="flex-1 w-full">
          <div className="bg-white rounded-xl shadow-xl p-3">
            <img
              src="/images/hero.jpg"
              alt="Skincare products"
              className="w-full h-[400px] object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* WRAPPER: Changed to bg-[#E8EBDD] so it matches the hero section perfectly */}
      <div className="w-full bg-[#E8EBDD] relative z-10">
        
        {/* 2. FLOATING STRIP */}
        <section className="max-w-6xl mx-auto -mt-16 px-4 md:px-0">
          <div className="bg-white rounded-2xl shadow-lg p-4 md:px-2 md:py-5">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-0 md:divide-x divide-gray-100">
              <Link href="/concerns/acne" className="flex flex-col items-center justify-center text-center p-1 group">
                <span className="text-[11px] xl:text-xs font-bold text-[#454B3B] group-hover:text-[#899477]">ACNE</span>
                <span className="text-[9px] text-gray-400 mt-0.5 uppercase tracking-wider">Blemishes</span>
              </Link>
              <Link href="/concerns/aging" className="flex flex-col items-center justify-center text-center p-1 group">
                <span className="text-[11px] xl:text-xs font-bold text-[#454B3B] group-hover:text-[#899477]">ANTI-AGING</span>
                <span className="text-[9px] text-gray-400 mt-0.5 uppercase tracking-wider">Fine Lines</span>
              </Link>
              <Link href="/concerns/dryness" className="flex flex-col items-center justify-center text-center p-1 group">
                <span className="text-[11px] xl:text-xs font-bold text-[#454B3B] group-hover:text-[#899477]">DRYNESS</span>
                <span className="text-[9px] text-gray-400 mt-0.5 uppercase tracking-wider">Hydration</span>
              </Link>
              <Link href="/concerns/pigmentation" className="flex flex-col items-center justify-center text-center p-1 group">
                <span className="text-[11px] xl:text-xs font-bold text-[#454B3B] group-hover:text-[#899477]">DARK SPOTS</span>
                <span className="text-[9px] text-gray-400 mt-0.5 uppercase tracking-wider">Brightening</span>
              </Link>
              <Link href="/concerns/sensitivity" className="flex flex-col items-center justify-center text-center p-1 group">
                <span className="text-[11px] xl:text-xs font-bold text-[#454B3B] group-hover:text-[#899477]">SENSITIVE</span>
                <span className="text-[9px] text-gray-400 mt-0.5 uppercase tracking-wider">Soothing</span>
              </Link>
              <Link href="/concerns/dullness" className="flex flex-col items-center justify-center text-center p-1 group">
                <span className="text-[11px] xl:text-xs font-bold text-[#454B3B] group-hover:text-[#899477]">DULLNESS</span>
                <span className="text-[9px] text-gray-400 mt-0.5 uppercase tracking-wider">Glow</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 3. SHOP BY CATEGORY */}
       {/* 3. SHOP BY CATEGORY */}

<ShopByCat />
<WhyWithUs />
<BestSellers />
<Promotion />
<DermatologistAdvice />
<Testimonies />




      
    

{/* 6. PROMO & BEAUTY TIPS SECTION */}



{/* TESTIMONIALS */}
{/* TESTIMONIALS */}


{/* FOOTER */}


      </div>
    </main>
  );
}

export default Home;