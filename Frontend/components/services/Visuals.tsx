'use client';

import { motion } from 'framer-motion';
import { Terminal, AppWindow, Server, Shield } from 'lucide-react';

// --- LINUX VISUAL ---
export const LinuxVisual = () => {
  return (
    <div className="relative w-full h-[300px] flex items-center justify-center">
      {/* Floating Icons Background */}
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        // UPDATED: Background and Border for Light/Dark
        className="absolute top-0 left-0 lg:left-10 p-3 bg-white/80 dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-white/10 backdrop-blur-md shadow-lg dark:shadow-none z-20"
      >
        <Terminal className="w-6 h-6 text-green-600 dark:text-green-400" />
      </motion.div>

      {/* Main Terminal Window (Kept dark to look like a terminal, but updated borders/shadows) */}
      <div className="relative z-10 w-[90%] md:w-[320px] bg-[#0A0A0A] border border-zinc-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-zinc-200/50 dark:shadow-green-900/10">
        <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
        <div className="p-5 font-mono text-xs text-zinc-400 space-y-2">
          <p><span className="text-green-500">root@vps:~#</span> apt update</p>
          <p className="text-zinc-600">Reading package lists... Done</p>
          <p><span className="text-green-500">root@vps:~#</span> ./deploy.sh</p>
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="h-1 bg-green-500/50 rounded-full mt-2"
          />
          <p className="text-green-400">&gt;&gt; Success!</p>
        </div>
      </div>
    </div>
  );
};

// --- WINDOWS VISUAL ---
export const WindowsVisual = () => {
  return (
    <div className="relative w-full h-[300px] flex items-center justify-center">
      {/* Floating Icon */}
      <motion.div 
        animate={{ y: [0, -15, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        // UPDATED: Background and Border for Light/Dark
        className="absolute top-0 right-0 lg:right-10 p-3 bg-white/80 dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-white/10 backdrop-blur-md shadow-lg dark:shadow-none z-20"
      >
        <AppWindow className="w-6 h-6 text-blue-600 dark:text-blue-400" />
      </motion.div>

      {/* Main Desktop Window (Kept dark, updated borders) */}
      <div className="relative z-10 w-[90%] md:w-[340px] bg-[#0f0f0f] border border-zinc-200 dark:border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-zinc-200/50 dark:shadow-blue-900/10">
        <div className="h-10 bg-[#1a1a1a] flex items-center justify-between px-4 border-b border-white/5">
          <span className="text-xs text-white font-semibold">Remote Desktop</span>
          <div className="flex gap-2">
             <div className="w-3 h-3 border border-white/20 rounded-sm" />
          </div>
        </div>
        <div className="p-6 grid grid-cols-2 gap-4">
           <div className="flex flex-col items-center gap-2 p-3 bg-blue-600/10 border border-blue-500/20 rounded-lg">
              <Server className="w-6 h-6 text-blue-500" />
              <span className="text-[10px] text-blue-200">Server Mgr</span>
           </div>
           <div className="flex flex-col items-center gap-2 p-3 bg-zinc-800/50 border border-white/5 rounded-lg">
              <Shield className="w-6 h-6 text-zinc-400" />
              <span className="text-[10px] text-zinc-400">Security</span>
           </div>
           <div className="col-span-2 bg-zinc-900/50 rounded-lg p-3 border border-white/5 space-y-2">
              <div className="h-1.5 w-full bg-zinc-800 rounded" />
              <div className="h-1.5 w-2/3 bg-zinc-800 rounded" />
           </div>
        </div>
      </div>
    </div>
  );
};