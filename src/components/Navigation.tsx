import { Search, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex-1">
          <button className="text-2xl font-bold tracking-[0.3em] hover:text-white/70 transition-colors duration-300">
            NIVORA
          </button>
        </div>

        <div className="flex items-center gap-12">
          <button className="text-sm tracking-[0.2em] hover:text-white/70 transition-all duration-300 hover:scale-105 relative group">
            MEN'S
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/70 group-hover:w-full transition-all duration-300"></span>
          </button>
          <button className="text-sm tracking-[0.2em] hover:text-white/70 transition-all duration-300 hover:scale-105 relative group">
            WOMEN'S
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/70 group-hover:w-full transition-all duration-300"></span>
          </button>
        </div>

        <div className="flex-1 flex items-center justify-end gap-6">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 hover:bg-white/5 rounded-full transition-all duration-300 hover:scale-110 group"
          >
            <Search className="w-5 h-5 group-hover:text-white/70 transition-colors" />
          </button>
          <button className="p-2 hover:bg-white/5 rounded-full transition-all duration-300 hover:scale-110 group relative">
            <ShoppingBag className="w-5 h-5 group-hover:text-white/70 transition-colors" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[10px] rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>
          <button className="px-6 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black text-sm tracking-[0.15em] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            SIGN UP
          </button>
        </div>
      </div>

      {isSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-b border-white/10 animate-slideDown">
          <div className="max-w-[1600px] mx-auto px-8 py-6">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full bg-transparent border-b border-white/20 pb-3 text-lg focus:outline-none focus:border-white/50 transition-colors"
              autoFocus
            />
          </div>
        </div>
      )}
    </nav>
  );
}
