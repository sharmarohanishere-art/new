'use client';

// REMOVED: import Navbar from '@/components/layout/Navbar';
import Pricing from '@/components/home/Pricing';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ReactNode } from 'react';

interface ServicePageProps {
  data: {
    title: string;
    subtitle: string;
    description: string;
    heroBadge: string;
    visual: ReactNode;
    features: { title: string; desc: string }[];
  };
}

export default function ServicePage({ data }: ServicePageProps) {
  return (
    <main className="min-h-screen bg-white dark:bg-[#050505] text-zinc-900 dark:text-white selection:bg-blue-500/30 transition-colors duration-300">
      
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-8 px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
          
          {/* LEFT COLUMN: Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block mb-4"
            >
              <span className="px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold tracking-wide">
                {data.heroBadge}
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white"
            >
              {data.title}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0"
            >
              {data.description}
            </motion.p>
          </div>

          {/* RIGHT COLUMN: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center items-center order-1 lg:order-2 mb-8 lg:mb-0"
          >
            {data.visual}
          </motion.div>

        </div>
      </section>

      {/* PRICING SECTION */}
      <Pricing />

      {/* FEATURES GRID */}
      <section className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/20 border-t border-zinc-200 dark:border-white/5 mt-10 transition-colors duration-300">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our {data.title}?</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Built for performance, security, and reliability.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {data.features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                
                // Framer Motion handles the physical movement (Zoom and Lift)
                whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { type: "spring", stiffness: 300, damping: 20 } 
                }}
                
                // CSS/Tailwind handles colors and the new INSET glow underneath
                className="
                  bg-white dark:bg-[#0A0A0A] 
                  border border-zinc-200 dark:border-white/5 
                  p-6 rounded-2xl 
                  group transition-all duration-300
                  hover:border-blue-500/50 
                  hover:[box-shadow:inset_0_0_20px_rgba(37,99,235,0.1)] 
                  dark:hover:[box-shadow:inset_0_0_30px_rgba(59,130,246,0.15)]
                "
              >
                <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-white flex items-center gap-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Check className="w-5 h-5 text-blue-600 dark:text-blue-500" />
                  {feature.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
