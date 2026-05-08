import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block">
              <span className="text-brand-orange font-medium tracking-widest uppercase text-sm">About Us</span>
              <div className="h-px w-full bg-brand-orange/50 mt-1"></div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-white leading-tight">
              A Legacy of <br/><span className="text-brand-orange">Flavors</span>
            </h2>
            
            <p className="text-lg text-zinc-400 leading-relaxed">
              Tandoori Junction is a family-style restaurant serving authentic North Indian food with traditional spices and fresh ingredients. Known for butter chicken, tandoori roti, and kebabs, we bring the true dhaba experience right to your table in Kanpur.
            </p>
            
            <p className="text-lg text-zinc-400 leading-relaxed">
              Whether you are looking for a cozy family dinner, a grand birthday celebration, or quick home delivery, our doors (and kitchens) are always open to serve you the best.
            </p>

            <div className="pt-4 flex items-center space-x-6">
              <div className="border-l-2 border-brand-orange pl-4">
                <p className="text-3xl font-serif text-white">10+</p>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="border-l-2 border-brand-orange pl-4">
                <p className="text-3xl font-serif text-white">100%</p>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Authentic Taste</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop" 
                alt="Chef preparing tandoori roti" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"></div>
            </div>
            {/* Artistic decoration */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-orange/20 blur-2xl rounded-full -z-10"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-orange/20 blur-2xl rounded-full -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
