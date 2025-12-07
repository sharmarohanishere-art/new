'use client';

import { SITE_CONFIG } from '@/lib/config';
import { motion } from 'framer-motion';

// --- NEW SPRING TRANSITION OBJECT ---
const spring = {
  type: "spring",
  damping: 10,
  stiffness: 100
};

// Separate the Card component to simplify the map function and ensure motion context
const InfrastructureCard = ({ card, i }: { card: any, i: number }) => {
    const IconComponent = card.icon; 

    return (
        // APPLIED: The spring transition is now the default for this motion.div
        <motion.div 
            key={i}
            // All animations (initial, whileInView, whileHover) will use 'spring' 
            // unless explicitly overridden.
            transition={spring} 
            
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            
            // Note: The specific transition in whileHover is now redundant as 
            // the top-level 'transition={spring}' already sets the spring type.
            whileHover={{ 
                scale: 1.03,
                y: -10,
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
            }}
        >
            <div className="aspect-[4/3] bg-zinc-100 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-white/5 mb-6 flex items-center justify-center">
                 <IconComponent className="w-16 h-16 text-zinc-900 dark:text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{card.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{card.desc}</p>
        </motion.div>
    );
}

export default function Infrastructure() {
    // ... (rest of the Infrastructure component)
  return (
    <section className="py-24 px-6 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <div className="text-blue-600 dark:text-blue-500 font-bold text-sm mb-4 uppercase">Infrastructure</div>
          <h2 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Cloud infrastructure that delivers.</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">Our infrastructure is built with high availability in mind, ensuring reliability and seamless performance.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {SITE_CONFIG.infrastructure.cards.map((card, i) => (
            <InfrastructureCard key={i} card={card} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}