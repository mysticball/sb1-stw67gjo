import { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'NVRA Compression',
    category: 'PERFORMANCE',
    price: 'AED 90',
    image: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=600',
    colors: ['#DC2626', '#1E40AF']
  },
  {
    id: 2,
    name: 'Essential Joggers',
    category: 'STREETWEAR',
    price: 'AED 120',
    image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600',
    colors: ['#171717', '#525252']
  },
  {
    id: 3,
    name: 'Minimal Hoodie',
    category: 'LIFESTYLE',
    price: 'AED 150',
    image: 'https://images.pexels.com/photos/8148577/pexels-photo-8148577.jpeg?auto=compress&cs=tinysrgb&w=600',
    colors: ['#171717', '#F5F5F5']
  },
  {
    id: 4,
    name: 'Performance Shorts',
    category: 'PERFORMANCE',
    price: 'AED 80',
    image: 'https://images.pexels.com/photos/6740791/pexels-photo-6740791.jpeg?auto=compress&cs=tinysrgb&w=600',
    colors: ['#171717', '#1E40AF']
  },
  {
    id: 5,
    name: 'Tech Tank',
    category: 'PERFORMANCE',
    price: 'AED 70',
    image: 'https://images.pexels.com/photos/6456151/pexels-photo-6456151.jpeg?auto=compress&cs=tinysrgb&w=600',
    colors: ['#171717', '#F5F5F5']
  },
  {
    id: 6,
    name: 'Signature Tee',
    category: 'ESSENTIALS',
    price: 'AED 65',
    image: 'https://images.pexels.com/photos/7679860/pexels-photo-7679860.jpeg?auto=compress&cs=tinysrgb&w=600',
    colors: ['#171717', '#F5F5F5', '#525252']
  }
];

export default function ShopCollection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-8 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        <div className="text-center mb-20 space-y-6">
          <h2 className="text-7xl font-bold tracking-wider">
            SHOP
            <span className="block mt-2 bg-gradient-to-r from-white to-neutral-600 bg-clip-text text-transparent">
              COLLECTION
            </span>
          </h2>
          <p className="text-neutral-400 text-lg tracking-[0.15em]">
            Performance-driven. Aesthetically refined.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] bg-neutral-900">
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/20 to-transparent z-10"></div>

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${
                  hoveredId === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button className="px-8 py-3 border border-white text-sm tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    QUICK VIEW
                  </button>
                </div>

                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-xs tracking-[0.15em] text-white/80">
                    {product.category}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg tracking-wide group-hover:text-white/70 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-lg font-light">{product.price}</span>
                </div>

                <div className="flex gap-2">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      className="w-6 h-6 rounded-full border border-white/20 hover:border-white transition-all duration-300 hover:scale-110"
                      style={{ backgroundColor: color }}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="group px-12 py-4 border border-white/30 hover:border-white hover:bg-white hover:text-black text-sm tracking-[0.2em] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            VIEW ALL PRODUCTS
          </button>
        </div>
      </div>
    </section>
  );
}
