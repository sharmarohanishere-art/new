'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  // 1. CHANGE THIS: Initialize to 'true' so it's visible immediately on Hard Refresh
  const [isLoading, setIsLoading] = useState(true);
  
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // 2. Logic: Ensure loader is active, wait, then hide.
    // This runs on Mount (Hard Refresh) AND on Route Change (SPA Navigation)
    const handleStart = () => {
      setIsLoading(true);
      document.body.style.overflow = 'hidden'; // Lock Scroll
    };

    const handleComplete = () => {
      setIsLoading(false);
      document.body.style.overflow = 'unset'; // Unlock Scroll
    };

    // Trigger start
    handleStart();

    // Wait 1 second, then hide
    const timer = setTimeout(() => {
      handleComplete();
    }, 1000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset'; // Cleanup safety
    };
  }, [pathname, searchParams]); // Triggers on URL change

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          data-role="preloader"
          key="loader"
          initial={{ opacity: 1 }} // Start fully visible
          exit={{ opacity: 0, filter: "blur(10px)" }} // Fade out smoothly
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-4">
            
            {/* Logo Animation */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse" />
              <Image
                src="/brand/image.svg"
                alt="FlashRDP logo"
                width={64}
                height={64}
                className="w-16 h-16 relative z-10 object-contain"
              />
            </motion.div>

            {/* Loading Bar */}
            <div className="w-[120px] h-1 bg-zinc-800 rounded-full overflow-hidden mt-4">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="w-full h-full bg-blue-500"
              />
            </div>

            {/* Text */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-500 text-xs font-mono tracking-widest uppercase"
            >
              Loading
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
