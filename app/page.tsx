import Link from "next/link";

function Home() {
  return (
    <main>
      
     
      <section className="min-h-[85vh] flex flex-col md:flex-row items-center gap-12 bg-[#E8EBDD] px-8 pt-16 pb-32">
        
        {/* 1. TEXT (Left side on desktop) */}
        <div className="flex-1">
          <p className="text-sm tracking-widest text-[#68715B]">
            WELCOME TO SKINNOVA
          </p>

          <h1 className="text-5xl font-serif font-bold text-[#454B3B] mt-2 leading-tight">
            Your Skin, <br />
            Your Natural Glow.
          </h1>

          <p className="text-lg text-gray-600 mt-5">
            Discover skincare that brings out your natural beauty.
          </p>

          <button className="bg-[#454B3B] text-white px-8 py-3 rounded-lg mt-6 hover:bg-[#68715B] transition-colors">
            Shop Now
          </button>

          <div className="flex flex-wrap items-center gap-6 mt-8">
            <div className="flex items-center gap-4">
              <p className="text-xs font-semibold text-[#454B3B]">
                CLEAN<br />INGREDIENTS
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-xs font-semibold text-[#454B3B]">
                CLINICALLY<br />TESTED
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-xs font-semibold text-[#454B3B]">
                SUITABLE FOR<br />SENSITIVE SKIN
              </p>
            </div>
          </div>
        </div>

        {/* 2. IMAGE (Right side on desktop) */}
        {/* Removed the outer flex-1, kept just one clean container */}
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

      {/* FLOATING CATEGORY STRIP */}
      {/* The -mt-24 pulls this section up over the hero image */}
      <section className="relative z-10 max-w-6xl mx-auto -mt-24 px-4 md:px-0">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:px-10 md:py-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-0 md:divide-x divide-gray-100">
            
            <Link href="/cleansers" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">CLEANSERS</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Purify</span>
            </Link>
            
            <Link href="/serums" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">SERUMS</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Glow</span>
            </Link>
            
            <Link href="/moisturizers" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">MOISTURIZERS</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Hydrate</span>
            </Link>
            
            <Link href="/sun-care" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">SUN CARE</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Protect</span>
            </Link>
            
            <Link href="/masks" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">MASKS</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Renew</span>
            </Link>
            
            <Link href="/sets" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">SETS & KITS</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Routine</span>
            </Link>
            
            <Link href="/new" className="flex flex-col items-center justify-center text-center p-2 group">
              <span className="text-sm font-bold text-[#454B3B] group-hover:text-[#899477] transition-colors">NEW ARRIVALS</span>
              <span className="text-[10px] text-gray-400 mt-1 uppercase">Discover</span>
            </Link>

          </div>
        </div>
      </section>

      {/* Add some spacing below the floating section since we pulled it up */}
      <div className="h-24"></div>

    </main>
  );
}

export default Home;