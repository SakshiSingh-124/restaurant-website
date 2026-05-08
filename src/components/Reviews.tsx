import { Star } from 'lucide-react';
import { reviews } from '../data';
import { motion } from 'motion/react';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-brand-orange font-medium tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-white">Guest Experiences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-zinc-950 p-8 rounded-2xl border border-zinc-800 relative"
            >
               {/* Quotation mark decoration */}
              <div className="absolute top-4 right-6 text-6xl font-serif text-zinc-800/50">"</div>
              
              <div className="flex items-center space-x-1 mb-6 relative z-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <p className="text-zinc-300 italic mb-6 relative z-10">"{review.text}"</p>
              <div className="flex items-center space-x-3 relative z-10 mt-auto">
                <div className="w-10 h-10 bg-brand-orange/20 rounded-full flex items-center justify-center text-brand-orange font-bold">
                  {review.author[0]}
                </div>
                <p className="font-medium text-white">{review.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
