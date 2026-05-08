import { motion } from 'motion/react';
import { businessInfo } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2000&auto=format&fit=crop" 
          alt="Authentic Indian Food" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-orange font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">
            Welcome to Kanpur
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif text-white mb-6 leading-tight">
            {businessInfo.name}
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-10 font-light hidden md:block">
            {businessInfo.tagline}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#menu" 
              className="px-8 py-4 bg-brand-orange hover:bg-brand-light hover:text-zinc-950 text-white rounded-full font-medium transition-all w-full sm:w-auto text-center"
            >
              Explore Menu
            </a>
            <a 
              href="#reservation" 
              className="px-8 py-4 bg-transparent border border-zinc-500 hover:border-brand-orange hover:text-brand-orange text-white rounded-full font-medium transition-all w-full sm:w-auto text-center"
            >
              Book a Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <a href="#about" className="flex flex-col items-center justify-center text-zinc-500 hover:text-brand-orange transition-colors">
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <div className="w-px h-12 bg-current opacity-50 block"></div>
        </a>
      </motion.div>
    </section>
  );
}
