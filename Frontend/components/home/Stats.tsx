'use client';
import { GLOBAL_STATS } from '@/lib/stats';
import WorldMap from './WorldMap';
import { motion, useSpring, useInView, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

// --- ANIMATED COUNTER COMPONENT ---
function Counter({ value }: { value: string }) {
  const ref = useRef(null);
  // Setting margin to a smaller negative value ensures the animation starts sooner
  const isInView = useInView(ref, { once: true, margin: "-50px" }); 
  
  // 1. Parse the number correctly
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  
  // 2. Is it a decimal?
  const isDecimal = value.includes('.');
  const decimalPlaces = isDecimal ? value.split('.')[1].replace(/[^0-9]/g, '').length : 0;

  // 3. Keep the suffix
  const suffix = value.replace(/[0-9,.]/g, '');

  const spring = useSpring(0, { 
    mass: 1, 
    stiffness: 50, 
    damping: 20, 
    duration: 1.5 
  });

  // 4. Transform Logic
  const display = useTransform(spring, (current) => {
    if (isDecimal) {
        return current.toFixed(decimalPlaces) + suffix;
    }
    // Only format integers
    return Math.round(current).toLocaleString() + suffix;
  });

  useEffect(() => {
    if (isInView) {
      spring.set(numericValue);
    }
  }, [isInView, numericValue, spring]);

  return (
    <span ref={ref} className="tabular-nums relative inline-block">
       <motion.span>{display}</motion.span>
    </span>
  );
}

export default function Stats() {
  return (
    // FIX: Changed bg-[#050505] to adaptive bg-white dark:bg-[#050505]
    <section className="py-24 px-6 bg-white dark:bg-[#050505] border-t border-zinc-200 dark:border-white/5 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-blue-600 dark:text-blue-500 font-bold text-sm mb-4 uppercase">Location</div>
          {/* FIX: Text color */}
          <h2 className="text-3xl font-bold mb-4 text-zinc-900 dark:text-white">Our Global Locations</h2>
          {/* FIX: Text color */}
          <p className="text-zinc-600 dark:text-zinc-400">Premium infrastructure with strategic locations worldwide</p>
        </div>
        
        {/* World Map Container */}
        <div className="w-full mb-20">
           {/* Note: WorldMap.tsx will also need fixing if it uses hardcoded dark colors internally */}
           <WorldMap />
        </div>

        {/* --- GLOBAL STATS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-zinc-200 dark:border-white/5 pt-16">
          {GLOBAL_STATS.map((stat, i) => (
            <motion.div 
              key={i} 
              className="text-center group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div 
                // FIX: Text color for counter value
                className="text-5xl md:text-6xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Counter value={stat.value} />
              </motion.div>

              {/* FIX: Text color for label */}
              <div className="text-zinc-500 font-mono text-sm uppercase tracking-widest group-hover:text-zinc-700 dark:group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
