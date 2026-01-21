export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-white/10 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-screen blur-3xl opacity-80 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-500/10 rounded-full mix-blend-screen blur-3xl opacity-80 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-2xl font-black bg-linear-to-r from-fuchsia-400 to-indigo-400 bg-clip-text text-transparent mb-4">
              DigiMarket
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your partner in digital marketing success. We help businesses grow online with powerful tools and strategies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-fuchsia-500/20 hover:border-fuchsia-400/40 transition-all duration-300">f</a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-fuchsia-500/20 hover:border-fuchsia-400/40 transition-all duration-300">𝕏</a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-fuchsia-500/20 hover:border-fuchsia-400/40 transition-all duration-300">in</a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h5 className="text-base font-bold text-white mb-5">Product</h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Features</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Pricing</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Security</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Updates</span></a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h5 className="text-base font-bold text-white mb-5">Company</h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">About Us</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Blog</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Careers</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Press</span></a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h5 className="text-base font-bold text-white mb-5">Legal</h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Privacy</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Terms</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Cookies</span></a></li>
              <li><a href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"><span className="group-hover:text-fuchsia-400">→</span><span className="ml-2">Contact</span></a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-slate-900/50 border border-white/10 backdrop-blur-xl p-8 rounded-2xl mb-12 shadow-xl shadow-black/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-black mb-2">Stay Updated</h4>
              <p className="text-slate-300">Get the latest news and updates delivered to your inbox.</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-400 transition-all duration-300"
              />
              <button type="submit" className="px-6 py-3 bg-linear-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-fuchsia-500/30 transition-all duration-300 whitespace-nowrap">
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-center md:text-left text-sm">
            &copy; {currentYear} DigiMarket. All rights reserved. | Made with <span className="text-red-400">❤️</span> by DigiMarket Team
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors duration-300">Status</a>
            <span className="text-slate-600">•</span>
            <a href="#" className="hover:text-white transition-colors duration-300">Sitemap</a>
            <span className="text-slate-600">•</span>
            <a href="#" className="hover:text-white transition-colors duration-300">API Docs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
