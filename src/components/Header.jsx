import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_20px_80px_-35px_rgba(0,0,0,0.8)]"></div>

      <nav className="relative max-w-6xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-black shadow-lg shadow-purple-500/30">
            DM
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black tracking-tight text-white">DigiMarket</div>
            <div className="h-1 w-12 bg-linear-to-r from-indigo-400 to-pink-400 rounded-full mt-1"></div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1 lg:space-x-2 text-slate-200">
          {[
            { href: '#features', label: 'Features' },
            { href: '#services', label: 'Services' },
            { href: '#pricing', label: 'Pricing' },
            { href: '#contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-xl hover:bg-white/10 hover:text-white border border-transparent hover:border-white/5 transition duration-300 font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex gap-3">
          <button className="bg-slate-900/60 border border-white/10 text-slate-100 px-4 py-2.5 rounded-xl hover:border-white/20 hover:text-white">
            Sign in
          </button>
          <button className="bg-linear-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition duration-300 transform hover:-translate-y-px font-semibold">
            Get started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-lg hover:bg-white/10 text-white transition duration-300"
          aria-label="Toggle navigation"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white mt-1.5 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white mt-1.5 transition-all duration-300 transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950/95 border-t border-white/10 px-4 py-4 space-y-3 animate-fadeIn">
          {[
            { href: '#features', label: 'Features' },
            { href: '#services', label: 'Services' },
            { href: '#pricing', label: 'Pricing' },
            { href: '#contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block text-slate-100 hover:text-white px-4 py-3 rounded-xl hover:bg-white/10 transition duration-300 font-medium"
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 bg-slate-900/80 border border-white/10 text-slate-100 px-4 py-3 rounded-xl hover:border-white/20">
              Sign in
            </button>
            <button className="flex-1 bg-linear-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white px-4 py-3 rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50">
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
