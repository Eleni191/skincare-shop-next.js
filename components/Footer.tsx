function Footer(){
    return(
        <footer className="w-full bg-[#454B3B] text-white px-4 md:px-8 pt-12 pb-6">
  <div className="max-w-[1400px] mx-auto">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">

      <div className="col-span-2 md:col-span-1">
        <h3 className="text-2xl font-serif font-bold mb-3">Skinova</h3>
        <p className="text-sm text-white/60 leading-relaxed max-w-xs">
          Gentle, effective skincare for every day. Authentic products delivered to your door.
        </p>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E6EADD] mb-4">Shop</h4>
        <ul className="space-y-2 text-sm text-white/70">
          <li>Cleansers</li>
          <li>Moisturizers</li>
          <li>Serums</li>
          <li>Sunscreen</li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E6EADD] mb-4">Company</h4>
        <ul className="space-y-2 text-sm text-white/70">
          <li>About us</li>
          <li>Contact</li>
          <li>FAQ</li>
          <li>Shipping & returns</li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E6EADD] mb-4">Contact</h4>
        <ul className="space-y-2 text-sm text-white/70">
          <li>Addis Ababa, Ethiopia</li>
          <li>hello@skinova.com</li>
          <li>+251 900 000 000</li>
        </ul>
      </div>

    </div>

    <div className="flex flex-col md:flex-row items-center justify-between gap-2 pt-6 text-xs text-white/50">
      <p>© 2026 Skinova. All rights reserved.</p>
      <p>Privacy Policy · Terms of Service</p>
    </div>
  </div>
</footer>
    );
}
export default Footer;