export default function Hero() {
  return (
    <section className="pt-28 pb-20 md:pb-32 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-[-10%] w-md h-112 bg-fuchsia-500/50 rounded-full mix-blend-screen blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-8%] w-104 h-104 bg-indigo-500/50 rounded-full mix-blend-screen blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-88 h-88 bg-emerald-400/40 rounded-full mix-blend-screen blur-3xl opacity-25 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 text-center relative z-10">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur">
          <span className="text-sm font-semibold text-white">✨ Welcome to digital success</span>
          <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
        </div>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-[0_8px_30px_rgba(99,102,241,0.3)]">
          Digital marketing
          <br />
          <span className="bg-linear-to-r from-fuchsia-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">Made simple</span>
        </h1>
        
        <p className="text-lg sm:text-2xl text-slate-200/90 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
          Grow your business with modern, data-driven digital marketing. Reach more customers, increase sales, and build a standout brand online.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-14">
          <button className="group relative bg-linear-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white px-10 py-4 rounded-xl text-lg font-bold shadow-xl shadow-fuchsia-500/30 hover:shadow-2xl hover:shadow-fuchsia-500/50 transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 overflow-hidden">
            <span className="relative z-10">Start free trial →</span>
            <div className="absolute inset-0 bg-linear-to-r from-indigo-500 via-purple-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
          <button className="px-10 py-4 rounded-xl text-lg font-semibold border border-white/20 text-white hover:bg-white/10 hover:border-white/40 hover:shadow-lg hover:shadow-white/10 transition-all duration-500 hover:-translate-y-1">
            Learn more
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8 pt-6">
          {[
            { value: '10K+', label: 'Happy users', gradient: 'from-fuchsia-400 to-pink-400' },
            { value: '500+', label: 'Active companies', gradient: 'from-orange-400 to-rose-400' },
            { value: '99%', label: 'Uptime', gradient: 'from-emerald-400 to-teal-400' },
            { value: '24/7', label: 'Support', gradient: 'from-indigo-400 to-purple-400' },
          ].map((item) => (
            <div key={item.label} className="group rounded-2xl bg-slate-900/50 border border-white/10 backdrop-blur-xl p-4 sm:p-6 text-left shadow-xl shadow-black/10 hover:shadow-fuchsia-500/20 hover:border-fuchsia-400/30 hover:-translate-y-2 transition-all duration-500">
              <div className={`text-3xl sm:text-4xl md:text-5xl font-black bg-linear-to-r ${item.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500`}>{item.value}</div>
              <p className="text-slate-300 text-sm sm:text-base mt-2 font-semibold group-hover:text-white transition-colors duration-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
