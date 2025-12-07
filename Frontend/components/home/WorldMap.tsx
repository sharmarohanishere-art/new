"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { X } from "lucide-react";
import { NETWORK_STATS } from "@/lib/stats"; 

// --- MOVED FROM map.ts ---
// This converts real world Lat/Lng to X/Y pixels on your specific 800x400 map image.
const MAP_WIDTH = 800;
const MAP_HEIGHT = 400;

function projectPoint(lat: number, lng: number) {
  const x = (lng + 180) * (MAP_WIDTH / 360);
  const y = (90 - lat) * (MAP_HEIGHT / 180);
  return { x, y };
}
// -------------------------

// Typing Effect Component
const TypingText = ({ text }: { text: string }) => {
  return (
    <span className="font-mono text-xs text-zinc-600 dark:text-zinc-500">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.05, delay: i * 0.05 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};

interface MapProps {
  dots?: Array<{
    start: { lat: number; lng: number; label?: string };
    end: { lat: number; lng: number; label?: string };
  }>;
  lineColor?: string;
}

export default function WorldMap({
  dots = [],
  lineColor = "#3b82f6",
}: MapProps) {
  
  const { theme } = useTheme();
  const [activePoint, setActivePoint] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePointClick = (id: string) => {
    setActivePoint(prev => prev === id ? null : id);
  };

  if (!mounted) {
    return (
        <div className="grid lg:grid-cols-3 gap-8 w-full">
            <div className="lg:col-span-2 relative h-full min-h-[400px] bg-zinc-100 dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-white/5 transition-colors duration-300 animate-pulse" />
            <div className="grid grid-cols-2 gap-4 h-full"> 
                {[1, 2, 3, 4].map(i => (
                     <div key={i} className="h-full bg-zinc-100 dark:bg-zinc-800 p-6 rounded-2xl animate-pulse" />
                ))}
            </div>
        </div>
    ); 
  }

  // Define Main Region (NJ) coordinates statically
  const njLocation = projectPoint(40.7128, -74.006);

  return (
    <div className="grid lg:grid-cols-3 gap-8 w-full"> 
      
      {/* --- LEFT: MAP CONTAINER --- */}
      <div className="lg:col-span-2 relative bg-zinc-50 dark:bg-[#0A0A0A] rounded-2xl border border-zinc-200 dark:border-white/5 overflow-hidden group transition-colors duration-300 flex items-center justify-center p-4">
        
        {/* Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />

        {/* CONSTRAINT CONTAINER: Forces 2:1 Aspect Ratio to match the image source */}
        <div className="relative w-full aspect-[2/1] max-w-4xl mx-auto">
            
            {/* Map Image */}
            <Image
              src="/images/world-map-static.png"
              alt="world map"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority={false}
              className={`object-fill pointer-events-none select-none transition-filter duration-300 opacity-100 dark:opacity-30
                          ${theme === 'light' ? 'filter invert' : ''}`}
              draggable={false}
            />

            {/* --- INTERACTIVE POINTS LAYER --- */}
            
            {/* 1. New Jersey (Source - Static) */}
            <div 
                className="absolute z-20" 
                style={{ 
                    // Convert 0-800 coordinates to pure percentages relative to the wrapper
                    left: `${(njLocation.x / 1050) * 100}%`, 
                    top: `${(njLocation.y / 460) * 100}%` 
                }}
            >
                <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
                    <button onClick={() => handlePointClick('nj')} className="relative flex items-center justify-center focus:outline-none group">
                        <span className="absolute w-8 h-8 bg-blue-500 rounded-full animate-ping opacity-50"></span>
                        <span className={`relative w-3 h-3 border-2 border-zinc-900 dark:border-white shadow-[0_0_20px_#3b82f6] rounded-full transition-colors ${activePoint === 'nj' ? 'bg-zinc-900 dark:bg-white' : 'bg-blue-400'}`}></span>
                    </button>
                    
                    <AnimatePresence>
                        {activePoint === 'nj' && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 5, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-6 left-1/2 -translate-x-1/2 min-w-[200px] bg-white/95 dark:bg-black/90 border border-zinc-300 dark:border-blue-500/30 backdrop-blur-md rounded-xl shadow-2xl z-30 overflow-hidden"
                        >
                            <button onClick={(e) => { e.stopPropagation(); setActivePoint(null); }} className="absolute top-2 right-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white p-1">
                                <X size={14} />
                            </button>
                            <div className="px-4 py-3">
                                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-2 mb-2 pr-6">
                                    <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">New Jersey</span>
                                    <span className="flex items-center gap-1.5 text-[10px] text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-400/10 px-1.5 py-0.5 rounded-full border border-green-300 dark:border-green-400/20">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-600 dark:bg-green-400 animate-pulse"/> Online
                                    </span>
                                </div>
                                <div className="space-y-1 font-mono">
                                    <div className="flex justify-between text-[10px] text-zinc-600 dark:text-zinc-500"><span>REGION</span><span className="text-zinc-900 dark:text-zinc-300">US-EAST</span></div>
                                    <div className="flex justify-between text-[10px] text-zinc-600 dark:text-zinc-500"><span>CAPACITY</span><span className="text-green-600 dark:text-green-400">94%</span></div>
                                </div>
                            </div>
                        </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* 2. Extra Destinations */}
            {dots.map((dot, i) => {
                const { x, y } = projectPoint(dot.end.lat, dot.end.lng);
                const pointId = `dest-${i}`;
                return (
                <div key={i} className="absolute z-20" style={{ left: `${(x / MAP_WIDTH) * 100}%`, top: `${(y / MAP_HEIGHT) * 100}%` }}>
                    <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
                        <button onClick={() => handlePointClick(pointId)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none ${activePoint === pointId ? 'bg-zinc-900 dark:bg-white scale-125 shadow-[0_0_10px_#18181b]' : 'bg-zinc-600 hover:bg-zinc-900 dark:hover:bg-zinc-400'}`} />
                        
                        <AnimatePresence>
                        {activePoint === pointId && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -5, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="absolute bottom-6 left-1/2 -translate-x-1/2 min-w-[140px] bg-white/95 dark:bg-zinc-900/95 border border-zinc-300 dark:border-white/10 backdrop-blur-md rounded-lg shadow-xl z-30"
                            >
                                <button onClick={(e) => { e.stopPropagation(); setActivePoint(null); }} className="absolute -top-2 -right-2 bg-zinc-200 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white rounded-full p-0.5 border border-zinc-300 dark:border-white/10">
                                    <X size={10} />
                                </button>
                                <div className="px-3 py-2 text-center">
                                    <div className="text-zinc-900 dark:text-white font-bold text-xs mb-1 whitespace-nowrap">{dot.end.label}</div>
                                    <div className="flex items-center justify-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                                        <TypingText text="Coming Soon..." />
                                    </div>
                                </div>
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/95 dark:bg-zinc-900/95 rotate-45 border-r border-b border-zinc-300 dark:border-white/10"></div>
                            </motion.div>
                        )}
                        </AnimatePresence>
                    </div>
                </div>
                );
            })}
            
        </div>
      </div>

      {/* --- RIGHT: 4 STATS CARDS --- */}
      <div className="grid grid-cols-2 gap-4 h-full"> 
        {NETWORK_STATS.map((stat, i) => (
            <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                
                whileHover={{ 
                    scale: 1.05,
                    y: -5, 
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                    transition: { type: "spring", stiffness: 200, damping: 15 }
                }}

                className="bg-zinc-50 dark:bg-[#0A0A0A] border border-zinc-200 dark:border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-500/30 transition-all group relative overflow-hidden h-full"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                        {/* ICON */}
                        <div className={`mb-4 ${stat.color} transition-colors duration-300`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        
                        {/* LABEL */}
                        <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${stat.color}`}>{stat.label}</div>
                        
                        {/* VALUE */}
                        <div className={`text-2xl font-bold font-mono tracking-tight mb-2 ${stat.color}`}>
                            {stat.value}
                        </div>
                    </div>
                    
                    {/* DESCRIPTION */}
                    <div className="text-[10px] text-zinc-600 dark:text-zinc-500 font-medium leading-relaxed mt-2 opacity-80 group-hover:opacity-100 transition-opacity">
                        {stat.description}
                    </div>
                </div>
            </motion.div>
        ))}
      </div>
    </div>
  );
}
