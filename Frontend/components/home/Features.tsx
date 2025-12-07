'use client';
import { SITE_CONFIG } from '@/lib/config';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';

export default function Features() {
  return (
    <section className="py-24 px-6 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">
        
        {/* --- HEADER BLOCK --- */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-blue-600 dark:text-blue-500 font-bold tracking-wider text-xs uppercase mb-2 block"
          >
            Infrastructure
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-zinc-900 dark:text-white"
          >
            Cloud infrastructure that delivers.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto"
          >
            Our infrastructure is built for reliability, ensuring high availability and seamless performance.
          </motion.p>
        </div>
        
        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              
              // This transition applies to the initial and inView animations (using delay)
              transition={{ delay: i * 0.05 }} 
              
              // FIX: Moved spring transition settings inside whileHover
              whileHover={{ 
                scale: 1.03,
                y: -10,
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                // The hover transition is now correctly nested here
                transition: { type: "spring", stiffness: 200, damping: 15 } 
              }}
            >
              <SpotlightCard className="p-8 h-full">
                <h3 className="text-zinc-900 dark:text-white font-bold text-lg mb-3 flex items-center gap-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}