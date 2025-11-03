export default function OurStory() {
  return (
    <section className="relative py-32 px-8 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="w-16 h-[1px] bg-white/30"></div>
              <h2 className="text-6xl font-bold tracking-wider leading-tight">
                OUR
                <span className="block mt-2 bg-gradient-to-r from-white to-neutral-500 bg-clip-text text-transparent">
                  STORY
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-neutral-300 leading-relaxed text-lg">
              <p className="hover:text-white transition-colors duration-300">
                Every piece begins with a single question:
              </p>
              <p className="text-2xl font-light tracking-wide text-white italic">
                "Would I wear this daily?"
              </p>
              <p className="hover:text-white transition-colors duration-300">
                We don't chase trends. We create timeless essentials that blend seamlessly
                into your life—designed for performance, refined for aesthetics, and built
                to endure.
              </p>
              <p className="hover:text-white transition-colors duration-300">
                From gym to street, our garments adapt to your movement, your goals,
                and your growth. Because luxury isn't about excess—it's about precision,
                quality, and authenticity.
              </p>
            </div>

            <div className="flex gap-8 pt-8">
              <div className="space-y-2">
                <div className="text-4xl font-bold">100%</div>
                <div className="text-sm text-neutral-500 tracking-wider">AUTHENTIC</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">24/7</div>
                <div className="text-sm text-neutral-500 tracking-wider">VERSATILE</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">∞</div>
                <div className="text-sm text-neutral-500 tracking-wider">TIMELESS</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-lg blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
            <img
              src="https://images.pexels.com/photos/6740822/pexels-photo-6740822.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Nivora Craftsmanship"
              className="relative w-full h-[600px] object-cover rounded-lg shadow-2xl group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-lg"></div>

            <div className="absolute bottom-8 left-8 right-8">
              <div className="text-sm tracking-[0.2em] text-white/80 mb-2">PHILOSOPHY</div>
              <div className="text-2xl font-light italic">Designed for daily wear</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
