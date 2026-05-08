import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function Reservation() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
      // Reset after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="reservation" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <div className="text-center mb-10 space-y-4">
            <span className="text-brand-orange font-medium tracking-widest uppercase text-sm">Book a Table</span>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white">Online Reservation</h2>
            <p className="text-zinc-400">Secure your spot for an amazing dining experience.</p>
          </div>

          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-500/10 border border-green-500/20 text-green-400 p-8 rounded-xl text-center"
            >
              <h3 className="text-2xl font-bold mb-2">Table Reserved!</h3>
              <p>We've received your booking request. We'll contact you shortly to confirm.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Full Name</label>
                  <input required type="text" id="name" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">Phone Number</label>
                  <input required type="tel" id="phone" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-zinc-400 mb-2">Date</label>
                  <input required type="date" id="date" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="time" className="block text-sm font-medium text-zinc-400 mb-2">Time</label>
                    <input required type="time" id="time" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all" />
                  </div>
                  <div>
                    <label htmlFor="guests" className="block text-sm font-medium text-zinc-400 mb-2">Guests</label>
                    <select required id="guests" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all appearance-none">
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="w-full bg-brand-orange hover:bg-brand-light hover:text-zinc-950 text-white font-medium py-4 rounded-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Processing...' : 'Confirm Reservation'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
