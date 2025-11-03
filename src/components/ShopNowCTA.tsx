export default function ShopNowCTA() {
  return (
    <section className="relative py-40 px-8 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-neutral-900 via-black to-black"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neutral-800/30 rounded-full blur-[150px] animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
        <div className="space-y-8">
          <h2 className="text-8xl font-bold tracking-wider leading-tight">
            <span className="block">ELEVATE</span>
            <span className="block mt-4 bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent">
              YOUR WARDROBE
            </span>
          </h2>

          <p className="text-xl text-neutral-400 tracking-[0.15em] max-w-2xl mx-auto leading-relaxed">
            Experience the fusion of performance and style. Join the movement.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
          <button className="group relative px-16 py-5 bg-white text-black text-sm tracking-[0.25em] font-bold overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]">
            <span className="relative z-10">SHOP NOW</span>
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-100 to-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>

          <button className="px-16 py-5 border-2 border-white/30 hover:border-white text-sm tracking-[0.25em] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            EXPLORE MORE
          </button>
        </div>

        <div className="grid grid-cols-3 gap-12 max-w-3xl mx-auto pt-16 border-t border-white/10 mt-20">
          <div className="space-y-2">
            <div className="text-4xl font-bold">150+</div>
            <div className="text-sm text-neutral-500 tracking-wider">PRODUCTS</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold">10K+</div>
            <div className="text-sm text-neutral-500 tracking-wider">CUSTOMERS</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold">4.9</div>
            <div className="text-sm text-neutral-500 tracking-wider">RATING</div>
          </div>
        </div>
      </div>

      <footer className="relative z-10 max-w-[1600px] mx-auto pt-32">
        <div className="border-t border-white/10 pt-12 pb-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="text-2xl font-bold tracking-[0.3em]">NIVORA</div>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Next-generation gymwear and streetwear built for performance and aesthetics.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm tracking-[0.2em] font-semibold">SHOP</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="hover:text-white transition-colors cursor-pointer">Men's Collection</li>
                <li className="hover:text-white transition-colors cursor-pointer">Women's Collection</li>
                <li className="hover:text-white transition-colors cursor-pointer">New Arrivals</li>
                <li className="hover:text-white transition-colors cursor-pointer">Best Sellers</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm tracking-[0.2em] font-semibold">SUPPORT</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
                <li className="hover:text-white transition-colors cursor-pointer">Size Guide</li>
                <li className="hover:text-white transition-colors cursor-pointer">Shipping Info</li>
                <li className="hover:text-white transition-colors cursor-pointer">Returns</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm tracking-[0.2em] font-semibold">CONNECT</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="hover:text-white transition-colors cursor-pointer">Instagram</li>
                <li className="hover:text-white transition-colors cursor-pointer">Twitter</li>
                <li className="hover:text-white transition-colors cursor-pointer">Facebook</li>
                <li className="hover:text-white transition-colors cursor-pointer">YouTube</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-12 pt-8 border-t border-white/5 text-sm text-neutral-500">
            <p>© 2025 Nivora. All rights reserved.</p>
            <div className="flex gap-8">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
