import { useState, useRef, useEffect } from 'react';

export default function HeroSection() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowPosition, setGlowPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const dressRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotX = ((y - centerY) / centerY) * 15;
    const rotY = ((x - centerX) / centerX) * 15;

    setRotateX(-rotX);
    setRotateY(rotY);
    setGlowPosition({ x: x - centerX, y: y - centerY });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current || e.touches.length === 0) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;

    const rotX = ((y - centerY) / centerY) * 15;
    const rotY = ((x - centerX) / centerX) * 15;

    setRotateX(-rotX);
    setRotateY(rotY);
    setGlowPosition({ x: x - centerX, y: y - centerY });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowPosition({ x: 0, y: 0 });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-radial from-neutral-900 via-black to-black"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neutral-800/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neutral-700/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div
        ref={containerRef}
        className="relative z-10 flex flex-col items-center justify-center px-8 mt-20 w-full h-screen cursor-none"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: '1200px' }}
      >
        <div
          ref={dressRef}
          className="relative w-[500px] h-[650px] mb-16 transition-transform duration-100 ease-out"
          style={{
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900 rounded-xl blur-2xl opacity-50"></div>

              <img
                src="/WhatsApp Image 2025-11-03 at 18.28.51_f65857c8.jpg"
                alt="NIVORA Premium Wear"
                className="relative w-full h-full object-cover rounded-xl shadow-2xl"
                style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.9)' }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-xl"></div>

              <div
                className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${50 + (glowPosition.x / 250) * 10}% ${50 + (glowPosition.y / 325) * 10}%, rgba(255,255,255,0.15) 0%, transparent 50%)`,
                  opacity: Math.abs(rotateX) > 0 || Math.abs(rotateY) > 0 ? 1 : 0,
                }}
              ></div>

              <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 backdrop-blur-sm rounded-full blur-2xl opacity-30"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 backdrop-blur-sm rounded-full blur-2xl opacity-20"></div>
            </div>
          </div>
        </div>

        <div className="text-center space-y-8 max-w-4xl absolute bottom-32">
          <h1 className="text-6xl md:text-7xl font-bold tracking-wider leading-tight">
            <span className="block mb-2">BUILT FOR</span>
            <span className="block bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              PERFORMANCE
            </span>
            <span className="block mt-2">AND AESTHETIC</span>
          </h1>

          <p className="text-xl text-neutral-400 tracking-[0.15em] max-w-2xl mx-auto leading-relaxed">
            Touch or move your mouse across the garment to explore the 3D depth and craft detail.
          </p>

          <button className="group relative px-12 py-4 bg-white text-black text-sm tracking-[0.2em] font-semibold overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]">
            <span className="relative z-10">EXPLORE COLLECTION</span>
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-200 to-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
