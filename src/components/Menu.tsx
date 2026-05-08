import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { menuItems } from '../data';

export default function Menu() {
  const [filter, setFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');

  const filteredMenu = menuItems.filter(item => filter === 'All' ? true : item.category === filter);

  return (
    <section id="menu" className="py-24 bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 space-y-4">
          <span className="text-brand-orange font-medium tracking-widest uppercase text-sm">Discover</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-white">Our Popular Menu</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">Explore handpicked delicacies that our customers love the most.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12 space-x-2 sm:space-x-4">
          {['All', 'Veg', 'Non-Veg'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category as 'All' | 'Veg' | 'Non-Veg')}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === category 
                  ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/25' 
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 hover:border-brand-orange/30 transition-colors flex flex-col sm:flex-row gap-4 justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold font-serif text-zinc-100">{item.name}</h3>
                    <div className={`w-3 h-3 rounded-full border-2 p-[1px] flex items-center justify-center ${item.category === 'Veg' ? 'border-green-600' : 'border-red-600'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${item.category === 'Veg' ? 'bg-green-600' : 'bg-red-600'}`} />
                    </div>
                  </div>
                  <p className="text-sm text-zinc-500">{item.desc}</p>
                </div>
                <div className="shrink-0 flex items-center sm:items-start text-brand-orange font-bold text-xl">
                  ₹{item.price}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
