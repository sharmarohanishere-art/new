'use client';

import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/config';
import { BRAND } from '@/lib/brand';
import { Icons } from '@/components/services/Icons'; // <--- NEW IMPORT

export default function Footer() {
  return (
    // MEDIUM SPACING: pt-16 (64px)
    // FIX: Main Footer Background & Border
    <footer data-role="footer" className="relative bg-white dark:bg-[#020202] border-t border-zinc-200 dark:border-white/5 pt-16 pb-8 px-6 overflow-hidden transition-colors duration-300">
      
      {/* Background Glow (Kept dark for styling) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* LAYOUT: Brand (Left) + Links (Right) */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-16">
          
          {/* --- LEFT: BRAND & PAYMENTS --- */}
          <div className="lg:w-1/3 flex flex-col items-start gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-blue-600/10 rounded-lg border border-blue-500/20 group-hover:bg-blue-600/20 transition-colors">
                <Image
                  src="/brand/image.svg"
                  alt="FlashRDP logo"
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain"
                />
              </div>
              {/* FIX: Brand text color */}
              <span className="font-bold text-xl tracking-tight flex items-center gap-1">
                <span className={`${BRAND.logo.wordmark.flashLight} dark:${BRAND.logo.wordmark.flashDark}`}>FLASH</span>
                <span className={BRAND.logo.wordmark.accent}>RDP</span>
              </span>
            </Link>
            
            {/* FIX: Description text color */}
            <p className="text-zinc-600 dark:text-zinc-500 text-sm leading-relaxed max-w-sm">
              {BRAND.description}
            </p>

            <div className="flex items-center gap-4">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 dark:bg-green-900/10 border border-green-300 dark:border-green-500/20 rounded-full w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600 dark:bg-green-500"></span>
                </span>
                <span className="text-green-600 dark:text-green-500 text-xs font-bold tracking-wide uppercase">All Systems Normal</span>
              </div>
              
              {/* Social Icons */}
              <div className="flex items-center gap-2">
                {[Icons.Twitter, Icons.Github, Icons.Discord].map((Icon, i) => (
                  // FIX: Social icon backgrounds/colors
                  <Link key={i} href="#" className="p-2 bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-white/5 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-all">
                    <Icon className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>

            {/* --- ACCEPTING CRYPTOS --- */}
            <div className="pt-4 mt-2 border-t border-zinc-200 dark:border-white/5 w-full">
               {/* FIX: Payment Header Text */}
               <p className="text-xs text-zinc-600 dark:text-zinc-500 font-semibold uppercase tracking-wider mb-3">Accepting Payments</p>
               <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                  {/* Crypto Icons - Text color handles SVG fill */}
                  <Icons.Bitcoin className="w-6 h-6 hover:text-[#F7931A] transition-colors cursor-help" title="Bitcoin" />
                  <Icons.Eth className="w-6 h-6 hover:text-[#627EEA] transition-colors cursor-help" title="Ethereum" />
                  <Icons.Ltc className="w-6 h-6 hover:text-[#345D9D] transition-colors cursor-help" title="Litecoin" />
                  <Icons.Usdt className="w-6 h-6 hover:text-[#26A17B] transition-colors cursor-help" title="Tether" />
                  {/* FIX: Cards badge background/text */}
                  <span className="text-xs bg-zinc-900 text-white dark:bg-zinc-900 dark:text-white px-2 py-1 rounded border border-zinc-300 dark:border-white/5">+ Cards</span>
               </div>
            </div>
          </div>

          {/* --- RIGHT: LINKS GRID --- */}
          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8">
            {SITE_CONFIG.footer.columns.map((col, i) => (
              <div key={i}>
                {/* FIX: Column Title Text color */}
                <h4 className="text-zinc-900 dark:text-white font-bold text-xs uppercase tracking-wider mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      {/* FIX: Link Text color */}
                      <Link href="#" className="text-zinc-600 dark:text-zinc-500 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors block">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* --- BOTTOM BAR --- */}
        {/* FIX: Bottom Bar Border and Text Colors */}
        <div className="border-t border-zinc-200 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 dark:text-zinc-500 uppercase tracking-wide">
          <p>© 2025 RDP.sh • 1337 Services GmbH</p>
          
          <div className="flex flex-wrap justify-center gap-8">
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Cookies</Link>
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">SLA</Link>
          </div>

          <div className="flex items-center gap-2 opacity-50">
             <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500" />
             <span>{BRAND.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
