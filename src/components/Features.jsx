export default function Features() {
  const features = [
    {
      title: "Social Media Management",
      description: "Schedule posts, manage multiple accounts, and track engagement all in one place.",
      icon: "📱",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "SEO Optimization",
      description: "Improve your search engine rankings with our advanced SEO tools and analytics.",
      icon: "🔍",
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/10 to-pink-500/10"
    },
    {
      title: "Email Marketing",
      description: "Create professional email campaigns and automate your marketing workflows.",
      icon: "📧",
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-500/10 to-red-500/10"
    },
    {
      title: "Analytics & Reports",
      description: "Get detailed insights into your marketing performance with real-time analytics.",
      icon: "📊",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/10 to-emerald-500/10"
    },
    {
      title: "Content Calendar",
      description: "Plan and organize your marketing content with our intuitive content calendar.",
      icon: "📅",
      color: "from-indigo-500 to-purple-500",
      bgColor: "from-indigo-500/10 to-purple-500/10"
    },
    {
      title: "24/7 Support",
      description: "Our dedicated support team is always ready to help you succeed.",
      icon: "💬",
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-500/10 to-orange-500/10"
    }
  ];

  return (
    <section id="features" className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-16 left-[-4%] w-72 h-72 bg-linear-to-br from-fuchsia-500/15 to-blue-400/10 rounded-full mix-blend-screen blur-3xl opacity-80 pointer-events-none"></div>
      <div className="absolute bottom-[-6%] right-[-2%] w-80 h-80 bg-linear-to-br from-amber-400/12 to-rose-400/12 rounded-full mix-blend-screen blur-3xl opacity-70 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white/10 border border-white/10 text-white backdrop-blur mb-4">🚀 Feature-packed platform</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-5">Powerful features</h2>
          <p className="text-slate-300 mb-2 max-w-3xl mx-auto text-lg font-medium">
            Everything you need to launch, scale, and measure your marketing—beautifully designed and battle-tested.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-8 shadow-2xl hover:shadow-fuchsia-500/20 transition-all duration-500 overflow-hidden hover:-translate-y-2"
            >
              {/* Animated gradient border */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-fuchsia-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-fuchsia-500/20 group-hover:via-purple-500/20 group-hover:to-indigo-500/20 transition-all duration-500"></div>
              
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-linear-to-br ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>

              {/* Floating Background Element */}
              <div className={`absolute -top-16 -right-16 w-40 h-40 bg-linear-to-br ${feature.color} rounded-full opacity-5 group-hover:opacity-20 transition-all duration-700 transform group-hover:scale-150 blur-3xl`}></div>

              <div className="relative z-10">
                <div className={`text-4xl mb-6 inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-linear-to-br ${feature.color} text-white shadow-2xl shadow-black/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:bg-linear-to-r group-hover:from-fuchsia-300 group-hover:via-purple-300 group-hover:to-blue-300 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                  {feature.title}
                </h3>
                <p className="text-slate-300 group-hover:text-slate-100 transition-all duration-500 leading-relaxed mb-6 text-[15px]">
                  {feature.description}
                </p>

                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 group-hover:text-white group-hover:border-fuchsia-400/50 group-hover:bg-fuchsia-500/15 group-hover:shadow-lg group-hover:shadow-fuchsia-500/25 transition-all duration-500">
                  <span className="font-semibold text-sm">Explore more</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-500">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
