'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Sun, Moon, ChevronDown, Menu, X, ArrowRight, BadgePercent, X as CloseIcon, Sparkles, Check, BellRing, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { BRAND } from '@/lib/brand';
import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useTheme } from 'next-themes';

export default function Navbar() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // PROMO BAR STATE
  const promo = SITE_CONFIG.promoBar;
  const [promoVisible, setPromoVisible] = useState(false);
  const [promoHeight, setPromoHeight] = useState(0);
  const promoRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  
  // POPUP STATE
  const popup = SITE_CONFIG.popup;
  const [popupVisible, setPopupVisible] = useState(false);

  // THEME & SCROLL
  const { theme, setTheme } = useTheme();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  // --- LOGIC: PROMO BAR PERSISTENCE (SMART 24H RULE) ---
  useEffect(() => {
    if (!promo?.enabled) return;
    
    // Create a unique key based on the message content. 
    // If you change the text in config, this key changes, forcing the bar to show again immediately.
    const messageKey = `promo-v1-${typeof window !== 'undefined' ? btoa(promo.message) : ''}`;
    
    const storedData = typeof window !== 'undefined' ? localStorage.getItem(messageKey) : null;
    
    if (storedData) {
      const { timestamp } = JSON.parse(storedData);
      const now = new Date().getTime();
      const twentyFourHours = 24 * 60 * 60 * 1000;

      // If > 24 hours have passed since dismissal, show it again
      if (now - timestamp > twentyFourHours) {
        setPromoVisible(true);
        localStorage.removeItem(messageKey); // Reset
      } else {
        setPromoVisible(false); // Still hidden
      }
    } else {
      setPromoVisible(true); // New message or never seen
    }
  }, [promo?.enabled, promo?.message]);

  const handleDismissPromo = () => {
    setPromoVisible(false);
    if (typeof window !== 'undefined') {
      const messageKey = `promo-v1-${btoa(promo.message)}`;
      const data = {
        value: 'true',
        timestamp: new Date().getTime()
      };
      localStorage.setItem(messageKey, JSON.stringify(data));
    }
  };

  // --- LOGIC: POPUP PERSISTENCE ---
  useEffect(() => {
    if (!popup?.enabled) return;
    const key = 'popup-hide';
    const dontShow = typeof window !== 'undefined' ? localStorage.getItem(key) === 'true' : false;
    
    // Delay popup slightly for dramatic effect
    const timer = setTimeout(() => {
        setPopupVisible(!dontShow);
    }, 1500);
    return () => clearTimeout(timer);
  }, [popup?.enabled]);

  const handleClosePopup = () => {
    if (!popup?.dismissible) return;
    setPopupVisible(false);
  };

  const handleDontShowPopup = () => {
    if (!popup?.dontShowAgain) return;
    setPopupVisible(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem('popup-hide', 'true');
    }
  };

  // --- LOGIC: HEIGHT CALCULATION ---
  useEffect(() => {
    if (promoVisible && promoRef.current) {
      setPromoHeight(promoRef.current.offsetHeight);
    } else {
      setPromoHeight(0);
    }
  }, [promoVisible, promo?.message]);

  useEffect(() => {
    const handleResize = () => {
      if (promoVisible && promoRef.current) {
        setPromoHeight(promoRef.current.offsetHeight);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [promoVisible]);

  // --- HANDLERS ---
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleCopyCTA = async () => {
    if (!promo?.ctaLabel) return;
    try {
      await navigator.clipboard.writeText(promo.ctaLabel);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* SPACER FOR PROMO BAR: Pushes content down so navbar doesn't overlap Hero */}
      <div data-role="promo-spacer" style={{ height: promoHeight, transition: 'height 0.3s ease' }} />

      {/* --- CRAZY AWESOME POPUP --- */}
      <AnimatePresence>
        {popup?.enabled && popupVisible && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center px-4"
          >
            {/* Backdrop Blur */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-md transition-all" 
                onClick={handleClosePopup}
                aria-hidden="true" 
            />

            {/* Modal Container */}
            <motion.div 
                initial={{ scale: 0.9, y: 20, rotateX: 10 }}
                animate={{ scale: 1, y: 0, rotateX: 0 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
                data-role="popup"
                className="relative max-w-sm w-full group perspective-1000"
            >
                {/* Glowing Background Blob */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                
                {/* Content Card */}
                <div className="relative bg-white dark:bg-[#0A0A0A] rounded-xl p-6 shadow-2xl ring-1 ring-gray-900/5">
                    
                    {/* Floating Icon */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                        <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/40">
                            <BellRing className="w-6 h-6 text-white animate-wiggle" />
                            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-[#0A0A0A] rounded-full animate-ping"></span>
                            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-[#0A0A0A] rounded-full"></span>
                        </div>
                    </div>

                    <div className="mt-6 text-center space-y-2">
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                            {popup.title}
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {popup.message}
                        </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3">
                        {popup.dismissible && (
                            <button
                            onClick={handleClosePopup}
                            className="w-full py-2.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-black font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                            >
                            Got it, thanks!
                            </button>
                        )}
                        {popup.dontShowAgain && (
                            <button
                            onClick={handleDontShowPopup}
                            className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                            >
                            Don&apos;t show this again
                            </button>
                        )}
                    </div>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CRAZY AWESOME PROMO BAR --- */}
      {promo?.enabled && promoVisible && (
        <div
          ref={promoRef}
          data-role="promo-bar"
          className="fixed top-0 left-0 right-0 z-[100] bg-blue-500 text-white shadow-md"
        >
          <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 min-h-[52px] py-2.5 flex items-center justify-center gap-4">
            
            {/* Content Container */}
            <div className="flex items-center gap-4 flex-1 overflow-hidden justify-center text-center">
              
              {/* Glowing Icon */}
              <div className="hidden md:flex relative">
                <div className="absolute inset-0 bg-blue-400 blur-md opacity-50 animate-pulse"></div>
                <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 p-1.5 rounded-lg">
                    <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 justify-center md:justify-start text-center md:text-left">
                <span className="text-white font-medium text-sm tracking-wide drop-shadow-sm">
                  {promo.message}
                </span>
                
                {promo.ctaLabel && (
                  <button
                    onClick={handleCopyCTA}
                    className="relative group flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
                      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <BadgePercent className="w-3.5 h-3.5 text-blue-300" />}
                      <span className={copied ? "text-green-400" : ""}>{copied ? "COPIED!" : promo.ctaLabel}</span>
                    </span>
                    {/* Button Hover Shine */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out" />
                  </button>
                )}
              </div>
            </div>

            {promo.dismissible && (
              <button
                onClick={handleDismissPromo}
                className="absolute right-4 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 hover:rotate-90 transition-all duration-300"
                aria-label="Dismiss promo"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <motion.nav 
        data-role="navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/80 dark:bg-[#050505]/80 backdrop-blur-xl border-b border-zinc-200 dark:border-white/5 h-16" 
            : "bg-transparent border-b border-transparent h-20"
        }`}
        style={{ top: promoHeight }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          
          {/* --- BRAND --- */}
          <Link href="/" className="flex items-center gap-2 group relative z-50">
            <div className="relative">
                <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                <Image
                  src="/brand/image.svg"
                  alt="FlashRDP logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 relative z-10 object-contain"
                />
            </div>
            <span className="font-bold text-xl tracking-tight transition-colors flex items-center gap-1">
              <span className={`${BRAND.logo.wordmark.flashLight} dark:${BRAND.logo.wordmark.flashDark}`}>FLASH</span>
              <span className={BRAND.logo.wordmark.accent}>RDP</span>
            </span>
          </Link>
          
          {/* --- DESKTOP NAVIGATION --- */}
          <div className="hidden md:flex items-center gap-8 h-full">
            {SITE_CONFIG.navbar.links.map((link) => (
              <div 
                key={link.label}
                className="relative h-full flex items-center"
                onMouseEnter={() => setHoveredLink(link.label)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <Link 
                  href={link.href} 
                  className={`text-[14px] font-medium flex items-center gap-1 transition-colors ${
                    hoveredLink === link.label ? 'text-blue-600 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${
                      hoveredLink === link.label ? "rotate-180 text-blue-600 dark:text-white" : "text-zinc-600 dark:text-zinc-600"
                    }`} />
                  )}
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && hoveredLink === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-[calc(100%-10px)] left-1/2 -translate-x-1/2 w-[340px] pt-4"
                    >
                      <div className="bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-2xl p-2 overflow-hidden ring-1 ring-black/5 dark:ring-white/5">
                        <div className="flex flex-col gap-1">
                          {link.dropdown.map((item) => (
                            <Link 
                              key={item.label} 
                              href={item.href}
                              className="flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-all group"
                            >
                              <div className="p-2.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-lg group-hover:border-blue-500/30 group-hover:bg-blue-500/10 transition-colors">
                                <item.icon className="w-5 h-5 text-zinc-500 dark:text-zinc-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" />
                              </div>
                              <div>
                                <div className="text-zinc-900 dark:text-white font-medium text-sm flex items-center gap-2">
                                  {item.label}
                                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-500" />
                                </div>
                                <div className="text-zinc-500 text-xs mt-0.5 leading-relaxed">{item.desc}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* --- RIGHT ACTIONS --- */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-full text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-all"
            >
               <Sun className="w-4 h-4 hidden dark:block" />
               <Moon className="w-4 h-4 block dark:hidden" />
            </button>
            
            <Link href="/login">
                <button className="relative group px-6 py-2 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black text-sm font-bold overflow-hidden transition-transform hover:scale-105 active:scale-95">
                    <span className="relative z-10">Log In</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity" />
                </button>
            </Link>
          </div>

          {/* --- MOBILE TOGGLE --- */}
          <button 
            className="md:hidden text-zinc-900 dark:text-zinc-400 hover:text-black dark:hover:text-white relative z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-[#050505] pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {SITE_CONFIG.navbar.links.map((link) => (
                <div key={link.label} className="space-y-3">
                  <div className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-white/10 pb-2">
                    {link.label}
                  </div>
                  {link.dropdown ? (
                    <div className="grid gap-4 pl-2">
                      {link.dropdown.map((item) => (
                        <Link 
                          key={item.label} 
                          href={item.href} 
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          <item.icon className="w-4 h-4" />
                          <span className="text-sm">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                     <Link href={link.href} className="text-zinc-600 dark:text-zinc-400 block" onClick={() => setMobileMenuOpen(false)}>
                        Go to {link.label}
                     </Link>
                  )}
                </div>
              ))}
              <div className="pt-6 border-t border-zinc-200 dark:border-white/10">
                <button className="w-full py-3 rounded-lg bg-blue-600 font-bold text-white">
                  Log In
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
