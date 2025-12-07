'use client';
import { SITE_CONFIG } from '@/lib/config';
import { ArrowRight, Terminal as TerminalIcon, Check, ShieldCheck, Wifi } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

// --- TERMINAL DATA ---
const TERMINAL_STEPS = [
  { text: "ssh root@rdp.sh -p 22", type: "command" },
  { text: "Establishing secure connection...", type: "info" },
  { text: "Verifying handshake...", type: "info" },
  { text: "Connection established (Latency: 14ms)", type: "success" },
  { text: "Loading user preferences...", type: "info" },
  { text: "Mounting NVMe volume [Encrypted]...", type: "info" },
  { text: "System Integrity: 100%", type: "success" },
  { text: "Privacy Shield: ACTIVE", type: "success" },
  { text: "Welcome to RDP.sh v2.0", type: "header" },
];

export default function Hero() {
  const { hero } = SITE_CONFIG;
  const [lines, setLines] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // --- TERMINAL ANIMATION LOGIC ---
  useEffect(() => {
    let currentIndex = 0;
    let timeoutId: NodeJS.Timeout;

    const addLine = () => {
      if (currentIndex >= TERMINAL_STEPS.length) {
        // Reset after a delay to loop the animation
        timeoutId = setTimeout(() => {
          setLines([]);
          currentIndex = 0;
          addLine();
        }, 5000);
        return;
      }

      const step = TERMINAL_STEPS[currentIndex];
      setLines((prev) => [...prev, step]);
      
      // Auto-scroll to bottom
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }

      currentIndex++;
      // Random typing delay for realism
      timeoutId = setTimeout(addLine, Math.random() * 500 + 300);
    };

    // Start animation
    timeoutId = setTimeout(addLine, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    // FIX: Changed bg-[#050505] to adaptive bg-white dark:bg-[#050505]
    <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-white dark:bg-[#050505]">
      
      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Glows are still dark/blue, which is fine for tech branding in light mode */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] md:w-[800px] md:h-[800px] bg-purple-900/20 blur-[120px] rounded-full mix-blend-screen" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] md:w-[800px] md:h-[800px] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        {/* FIX: Changed gradient background to adaptive */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white dark:from-[#050505] to-transparent" />
      </div>

      {/* --- HERO CONTENT --- */}
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full relative z-10 pt-16 pb-12 md:pt-20 md:pb-20">
        
        {/* LEFT: TEXT */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-block mb-8">
            <span className="px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold tracking-wide shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)]">
              {hero.badge}
            </span>
          </motion.div>

          {/* FIX: Title Text Color */}
          <h1 className="text-4xl sm:text-5xl lg:text-[5.5rem] font-bold leading-[1.1] tracking-tight mb-6 sm:mb-8 text-zinc-900 dark:text-white">
            {hero.title} <span className="relative inline-block px-3 group mx-1">
              <span className="absolute inset-0 bg-[#1c3a8a] -skew-x-6 rounded-lg group-hover:bg-[#2563eb] transition-colors duration-500 shadow-[0_0_30px_-5px_rgba(37,99,235,0.4)]"></span>
              <span className="relative text-white z-10">{hero.titleSuffix.split(" ")[0]}</span>
            </span>
            <br /> {hero.titleSuffix.split(" ").slice(1).join(" ")}
          </h1>

          {/* FIX: Description Text Color */}
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed max-w-lg">
            {hero.description}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
             {/* FIX: Button Inverted Colors */}
             <button className="group bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-4 rounded-xl font-bold hover:bg-black dark:hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-[0_0_20px_-5px_rgba(0,0,0,0.2)] dark:shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]">
               Instant deployment 
               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </button>
          </div>

          <div className="flex flex-wrap gap-4">
            {hero.stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                // FIX: Stats Card Background/Border
                className="flex items-center gap-3 bg-zinc-100/40 border border-zinc-200/80 dark:bg-zinc-900/40 dark:border-white/5 backdrop-blur-sm rounded-lg px-4 py-2 hover:border-blue-500/50 transition-colors cursor-default"
              >
                <stat.icon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
                {/* FIX: Stats Text Color */}
                <span className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: LIVE TERMINAL */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative perspective-1000 max-w-2xl w-full mx-auto lg:mx-0 lg:max-w-none"
        >
          {/* Glow behind terminal (kept dark, fine for contrast) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-blue-600/20 blur-[100px] rounded-full -z-10 animate-pulse" />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            // FIX: Terminal Border/Background (Keep terminal UI dark, but ensure contrast)
            className="relative rounded-xl overflow-hidden aspect-[16/10] group border border-zinc-300 dark:border-white/10 bg-zinc-950 dark:bg-[#0a0a0a]/90 backdrop-blur-xl shadow-2xl flex flex-col"
          >
             {/* Terminal Header (Keep Dark) */}
             <div className="h-10 border-b border-zinc-200 dark:border-white/5 bg-zinc-100/10 dark:bg-white/[0.02] flex items-center px-4 gap-2 justify-between">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="text-[10px] font-mono text-zinc-500 flex items-center gap-2">
                    <ShieldCheck size={12} /> root@rdp.sh:~
                </div>
             </div>
             
             {/* Terminal Body (Keep Dark) */}
             <div ref={scrollRef} className="flex-1 p-6 font-mono text-sm overflow-y-auto scrollbar-hide">
                <div className="space-y-2">
                    {lines.map((line, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex gap-2"
                        >
                            {/* Line Prefix */}
                            <span className="text-zinc-600 select-none min-w-[20px] text-right">{i + 1}</span>
                            
                            {/* Content Logic */}
                            <div className="flex-1 break-all">
                                {line.type === 'command' && (
                                    <span className="text-white">
                                        <span className="text-green-500 mr-2">➜</span>
                                        {line.text}
                                    </span>
                                )}
                                {line.type === 'info' && <span className="text-zinc-400">{line.text}</span>}
                                {line.type === 'success' && <span className="text-green-400">{line.text}</span>}
                                {line.type === 'header' && (
                                    <span className="text-blue-400 font-bold block mt-4 border-t border-blue-500/20 pt-4">
                                        {line.text}
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {/* Blinking Cursor */}
                    <div className="flex gap-2">
                        <span className="text-zinc-600 select-none min-w-[20px] text-right">{lines.length + 1}</span>
                        <span className="text-green-500 animate-pulse">_</span>
                    </div>
                </div>
             </div>

             {/* Footer Status Bar (Adaptive Background) */}
             <div className="h-8 border-t border-zinc-200 dark:border-white/5 bg-zinc-200/40 dark:bg-black/40 flex items-center px-4 justify-between text-[10px] text-zinc-500 font-mono">
                <div className="flex items-center gap-2">
                    <Wifi size={12} className="text-green-600 dark:text-green-500" /> Connected
                </div>
                <div>UTF-8</div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
