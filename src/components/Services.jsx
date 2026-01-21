export default function Services() {
  const services = [
    {
      name: "Starter Plan",
      price: "$29",
      period: "/month",
      description: "Perfect for individuals and small projects",
      features: [
        "✓ Up to 5 social accounts",
        "✓ Basic analytics",
        "✓ 500 scheduled posts/month",
        "✓ Email support",
        "✗ Team collaboration",
        "✗ Custom integrations"
      ]
    },
    {
      name: "Professional Plan",
      price: "$99",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "✓ Unlimited social accounts",
        "✓ Advanced analytics",
        "✓ Unlimited scheduled posts",
        "✓ Priority email support",
        "✓ Team collaboration",
        "✗ API access"
      ],
      popular: true
    },
    {
      name: "Enterprise Plan",
      price: "Custom",
      period: "pricing",
      description: "For large-scale operations",
      features: [
        "✓ Everything in Professional",
        "✓ Dedicated account manager",
        "✓ Custom integrations",
        "✓ 24/7 phone support",
        "✓ API access",
        "✓ White-label solution"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-linear-to-br from-gray-900 to-slate-900 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-br from-purple-600 to-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-linear-to-br from-indigo-600 to-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white/10 border border-white/10 text-white backdrop-blur mb-4">💎 Pricing</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Simple, Transparent Pricing</h2>
          <p className="text-gray-300 mb-2 max-w-3xl mx-auto text-lg font-medium">
            Choose the perfect plan for your business. Always flexible and scalable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative rounded-2xl transition-all duration-500 overflow-hidden group ${
                service.popular
                  ? 'md:scale-105 md:z-10 shadow-2xl shadow-fuchsia-500/30 ring-2 ring-fuchsia-400/60'
                  : 'shadow-xl hover:shadow-2xl hover:shadow-purple-500/20'
              } border ${service.popular ? 'border-fuchsia-400/30' : 'border-white/10'} bg-white/5 backdrop-blur-xl hover:-translate-y-2`}
            >
              {/* Animated gradient overlay */}
              <div className={`absolute inset-0 bg-linear-to-br ${service.popular ? 'from-fuchsia-500/10 via-purple-500/10 to-indigo-500/10' : 'from-transparent to-transparent'} group-hover:from-fuchsia-500/5 group-hover:via-purple-500/5 group-hover:to-indigo-500/5 transition-all duration-700`}></div>
              
              {/* Card Background */}
              <div
                className={`p-8 md:p-10 h-full relative ${
                  service.popular
                    ? 'bg-linear-to-br from-fuchsia-600 via-purple-700 to-indigo-700 text-white'
                    : 'bg-slate-900/90 text-white'
                }`}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="mb-6 inline-flex items-center gap-2">
                    <span className="bg-white/95 backdrop-blur text-purple-700 font-black px-5 py-2.5 rounded-full text-xs shadow-xl shadow-white/20 animate-pulse">
                      ⭐ MOST POPULAR
                    </span>
                  </div>
                )}

                <h3 className={`text-3xl font-black mb-3 ${service.popular ? 'text-white' : 'text-white'}`}>
                  {service.name}
                </h3>
                <p className={`text-sm mb-8 ${service.popular ? 'text-purple-100' : 'text-gray-400'} font-medium`}>
                  {service.description}
                </p>

                <div className="mb-10">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-6xl md:text-7xl font-black ${service.popular ? 'text-white' : 'text-white'}`}>
                      {service.price}
                    </span>
                    <span className={`text-sm ${service.popular ? 'text-purple-100' : 'text-gray-400'}`}>
                      {service.period}
                    </span>
                  </div>
                </div>

                <button
                  className={`w-full py-4 rounded-xl font-bold text-lg mb-10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 shadow-lg ${
                    service.popular
                      ? 'bg-white text-purple-700 hover:shadow-2xl hover:shadow-white/30 font-black'
                      : 'bg-linear-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white hover:shadow-fuchsia-500/50'
                  }`}
                >
                  Get Started
                </button>

                <div className={`border-t ${service.popular ? 'border-purple-400/30' : 'border-slate-700'}`}></div>

                <ul className="space-y-4 mt-10">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className={`text-sm flex items-start transition duration-300 font-medium ${
                        feature.includes('✗')
                          ? service.popular ? 'text-purple-200 opacity-50' : 'text-gray-500'
                          : service.popular ? 'text-white' : 'text-gray-300'
                      }`}
                    >
                      <span className={`mr-3 shrink-0 text-lg font-black ${feature.includes('✓') ? service.popular ? 'text-white' : 'text-green-400' : 'text-gray-600'}`}>{feature.includes('✓') ? '✓' : '✗'}</span>
                      <span>{feature.replace('✓ ', '').replace('✗ ', '')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-300 mb-4 text-lg">All plans include a 14-day free trial. No credit card required.</p>
          <button className="bg-white/5 border border-white/15 text-white font-semibold px-8 py-4 rounded-xl hover:border-fuchsia-300/50 hover:bg-fuchsia-500/10 transition transform hover:-translate-y-0.5">
            View detailed comparison →
          </button>
        </div>
      </div>
    </section>
  );
}
