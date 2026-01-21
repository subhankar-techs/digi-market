import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-indigo-500/15 to-cyan-400/12 rounded-full mix-blend-screen blur-3xl opacity-80 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-linear-to-br from-fuchsia-500/15 to-purple-500/12 rounded-full mix-blend-screen blur-3xl opacity-80 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white/10 border border-white/10 text-white backdrop-blur mb-4">📧 Contact</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Get in touch</h2>
          <p className="text-slate-300 mb-2 max-w-2xl mx-auto text-lg font-medium">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Phone', value: '+1 (555) 123-4567', gradient: 'from-cyan-500 to-blue-500', icon: '📞' },
            { label: 'Email', value: 'support@digimarket.com', gradient: 'from-fuchsia-500 to-purple-500', icon: '📧' },
            { label: 'Location', value: 'San Francisco, CA', gradient: 'from-amber-500 to-orange-500', icon: '📍' },
          ].map((item) => (
            <div key={item.label} className="group text-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 shadow-lg shadow-black/10 hover:shadow-fuchsia-500/20 hover:border-fuchsia-400/30 hover:-translate-y-1 transition-all duration-500">
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-linear-to-br ${item.gradient} text-white rounded-2xl mb-4 text-2xl shadow-xl shadow-black/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>{item.icon}</div>
              <h4 className="font-bold text-white mb-2 text-lg">{item.label}</h4>
              <p className="text-slate-300 text-sm md:text-base group-hover:text-white transition-colors duration-300">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative bg-slate-900/50 border border-white/10 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-2xl shadow-black/20">
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-br from-fuchsia-500/5 via-transparent to-indigo-500/5 rounded-2xl pointer-events-none"></div>
          
          {submitted && (
            <div className="mb-6 p-5 bg-emerald-500/10 border border-emerald-400/40 rounded-xl text-emerald-200 text-center font-semibold animate-fadeIn shadow-lg shadow-emerald-500/10">
              <span className="text-2xl mr-2">✓</span> Thank you! We'll be in touch soon.
            </div>
          )}

          <div className="space-y-6 text-left relative z-10">
            <div className="group">
              <label htmlFor="name" className="block text-white font-bold mb-3 text-sm uppercase tracking-wide">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 border border-white/10 rounded-xl bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-400 focus:bg-white/10 transition-all duration-300 hover:border-white/20"
                placeholder="John Doe"
              />
            </div>

            <div className="group">
              <label htmlFor="email" className="block text-white font-bold mb-3 text-sm uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 border border-white/10 rounded-xl bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-400 focus:bg-white/10 transition-all duration-300 hover:border-white/20"
                placeholder="john@example.com"
              />
            </div>

            <div className="group">
              <label htmlFor="message" className="block text-white font-bold mb-3 text-sm uppercase tracking-wide">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full px-5 py-4 border border-white/10 rounded-xl bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-400 focus:bg-white/10 transition-all duration-300 hover:border-white/20 resize-none"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white py-4 md:py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-fuchsia-500/40 transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02] shadow-lg shadow-fuchsia-500/25"
            >
              Send Message →
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
