import { Layers, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Premium Materials',
    description: '85% Nylon, 15% Elastane blend for superior comfort and durability'
  },
  {
    icon: Zap,
    title: 'Adaptive Design',
    description: 'Seamlessly transitions from intense training to casual streetwear'
  },
  {
    icon: Shield,
    title: 'Built to Last',
    description: 'Reinforced stitching and fade-resistant fabrics for long-term wear'
  }
];

export default function PerformanceCraft() {
  return (
    <section className="relative py-32 px-8 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black"></div>

      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-neutral-900/20 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-neutral-800/20 rounded-full blur-[150px]"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        <div className="text-center mb-20 space-y-6">
          <div className="inline-block">
            <div className="w-16 h-[1px] bg-white/30 mx-auto mb-6"></div>
          </div>
          <h2 className="text-7xl font-bold tracking-wider leading-tight">
            PERFORMANCE
            <span className="block mt-2 bg-gradient-to-r from-white to-neutral-600 bg-clip-text text-transparent">
              & CRAFT
            </span>
          </h2>
          <p className="text-neutral-400 text-lg tracking-[0.15em] max-w-2xl mx-auto">
            Every garment is engineered with precision and crafted for those who demand excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-neutral-900/50 to-black border border-white/5 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative space-y-6">
                <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-white/80" />
                </div>

                <h3 className="text-2xl font-semibold tracking-wide">{feature.title}</h3>

                <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900 rounded-lg blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
            <img
              src="https://images.pexels.com/photos/6456299/pexels-photo-6456299.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Craftsmanship Detail"
              className="relative w-full h-[500px] object-cover rounded-lg shadow-2xl group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-lg"></div>
          </div>

          <div className="space-y-8">
            <h3 className="text-5xl font-bold tracking-wide leading-tight">
              Designed for
              <span className="block mt-2 text-neutral-400">
                Movement
              </span>
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="w-2 h-2 bg-white rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="space-y-2">
                  <h4 className="text-xl font-semibold group-hover:text-white/70 transition-colors">Moisture-Wicking Technology</h4>
                  <p className="text-neutral-400 leading-relaxed">
                    Advanced fabric engineering keeps you dry and comfortable during high-intensity sessions
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="w-2 h-2 bg-white rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="space-y-2">
                  <h4 className="text-xl font-semibold group-hover:text-white/70 transition-colors">Four-Way Stretch</h4>
                  <p className="text-neutral-400 leading-relaxed">
                    Unrestricted mobility in every direction for complete freedom of movement
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="w-2 h-2 bg-white rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="space-y-2">
                  <h4 className="text-xl font-semibold group-hover:text-white/70 transition-colors">Timeless Aesthetics</h4>
                  <p className="text-neutral-400 leading-relaxed">
                    Minimalist design language that never goes out of style
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
