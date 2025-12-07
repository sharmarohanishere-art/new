"use client";

import { 
  LifeBuoy, 
  MessageCircle, 
  Mail, 
  Ticket, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight,
  FileText,
  Clock,
  Calendar,
  Globe
} from "lucide-react";
import { motion } from "framer-motion";
import { HELP_CONTENT } from "@/lib/help";
import { useState, useEffect } from "react";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// --- BUSINESS LOGIC ---
const checkBusinessStatus = () => {
  // 1. Get current time in Asia/Kolkata (Target Timezone)
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    timeZone: "Asia/Kolkata", 
    hour: 'numeric', 
    minute: 'numeric', 
    hour12: false, 
    weekday: 'short' 
  };
  
  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(now);
  
  const dayStr = parts.find(p => p.type === 'weekday')?.value; // "Mon", "Tue"...
  const hour = parseInt(parts.find(p => p.type === 'hour')?.value || "0");
  const minute = parseInt(parts.find(p => p.type === 'minute')?.value || "0");
  const currentTime = hour + minute / 60; // Decimal time for easy comparison (e.g. 14.5 = 14:30)

  // 2. Define Rules (IST) based on your image
  // Mon-Sat: 14:00-19:00 AND 23:00-05:00 (next day)
  // Sun:     16:00-18:00 AND 23:00-05:30 (next day)
  
  // Note: We handle "Next day" logic by checking if it's currently late night (23+) OR early morning (0-5)
  
  let isOpen = false;
  const isSunday = dayStr === 'Sun';

  if (isSunday) {
    // Sunday Rules
    // Shift 1: 16:00 - 18:00
    if (currentTime >= 16 && currentTime < 18) isOpen = true;
    
    // Shift 2 Start: 23:00 - 24:00
    if (currentTime >= 23) isOpen = true;
    
    // Early Morning (technically part of Saturday's night shift): 00:00 - 05:00
    if (currentTime >= 0 && currentTime < 5) isOpen = true;

  } else {
    // Mon-Sat Rules
    // Shift 1: 14:00 - 19:00
    if (currentTime >= 14 && currentTime < 19) isOpen = true;
    
    // Shift 2 Start: 23:00 - 24:00
    if (currentTime >= 23) isOpen = true;

    // Early Morning Checks (The 00:00-05:00 slot belongs to previous day's shift)
    if (dayStr === 'Mon') {
        // Monday morning corresponds to Sunday night shift (ends 05:30)
        if (currentTime >= 0 && currentTime < 5.5) isOpen = true;
    } else {
        // Tue-Sat morning corresponds to previous Mon-Fri night shift (ends 05:00)
        if (currentTime >= 0 && currentTime < 5) isOpen = true;
    }
  }

  return { isOpen, dayStr, timeStr: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}` };
};

export default function HelpPage() {
  const [status, setStatus] = useState<{ isOpen: boolean; dayStr?: string; timeStr?: string } | null>(null);

  useEffect(() => {
    setStatus(checkBusinessStatus());
    const timer = setInterval(() => setStatus(checkBusinessStatus()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white transition-colors duration-300">
      
      {/* BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]" />
      </div>

      {/* HERO SECTION */}
      <section className="relative z-10 border-b border-zinc-200 dark:border-white/5 bg-white/50 dark:bg-[#050505]/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 relative">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeInUp} 
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold tracking-wide mb-6">
              <LifeBuoy className="w-3.5 h-3.5" />
              {HELP_CONTENT.hero.label}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-white dark:via-zinc-200 dark:to-zinc-500">
              {HELP_CONTENT.hero.title}
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              {HELP_CONTENT.hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT WRAPPER */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto px-6 py-16 space-y-24 relative z-10"
      >
        
        {/* --- SUPPORT CHANNELS GRID --- */}
        <div className="space-y-10">
          <motion.div variants={fadeInUp} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <LifeBuoy className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Support Channels</h2>
                    <p className="text-zinc-500 dark:text-zinc-400">Choose the method that works best for you.</p>
                </div>
            </div>
          </motion.div>

          {/* CHANGED TO 2 COLUMNS TO FIT 4 ITEMS NICELY */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* 1. TICKET DEPARTMENTS */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-[2rem] border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A] shadow-xl flex flex-col h-full"
            >
                <div className="flex items-center gap-4 mb-8">
                    <span className="p-4 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        <Ticket size={24} />
                    </span>
                    <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Ticket Support</h3>
                        <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            Official Channel
                        </p>
                    </div>
                </div>
                <div className="space-y-6 flex-1">
                    {HELP_CONTENT.departments.map((dept, idx) => (
                    <div key={dept.title} className="pl-4 border-l-2 border-zinc-100 dark:border-white/10 hover:border-blue-500 transition-all">
                        <a href={dept.href} className="text-base font-bold text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group/link">
                            {dept.title}
                            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                        </a>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{dept.desc}</p>
                    </div>
                    ))}
                </div>
                <button className="mt-8 w-full py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-sm hover:opacity-90 transition-opacity">
                    Open New Ticket
                </button>
            </motion.div>

            {/* 2. BUSINESS HOURS (NEW) */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-[2rem] border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A] shadow-xl flex flex-col h-full overflow-hidden"
            >
                {/* Dynamic Status Header */}
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-4">
                        <span className="p-4 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                            <Clock size={24} />
                        </span>
                        <div>
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Business Hours</h3>
                            
                            {/* LIVE STATUS BADGE */}
                            {status ? (
                                <div className={`flex items-center gap-2 mt-1 text-xs font-bold px-2 py-0.5 rounded-full w-fit ${status.isOpen ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'}`}>
                                    <span className={`relative flex h-2 w-2`}>
                                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${status.isOpen ? 'bg-emerald-500' : 'bg-zinc-400'}`}></span>
                                      <span className={`relative inline-flex rounded-full h-2 w-2 ${status.isOpen ? 'bg-emerald-500' : 'bg-zinc-500'}`}></span>
                                    </span>
                                    {status.isOpen ? "Currently Online" : "Currently Offline"}
                                </div>
                            ) : (
                                <div className="h-5 w-24 bg-zinc-100 dark:bg-zinc-800 rounded animate-pulse mt-1" />
                            )}
                        </div>
                   </div>
                   <div className="text-right hidden sm:block">
                        <div className="text-xs text-zinc-400 font-mono">Current Time (IST)</div>
                        <div className="text-lg font-mono font-bold text-zinc-900 dark:text-white">
                           {status?.timeStr || "--:--"}
                        </div>
                   </div>
                </div>

                {/* Schedule List */}
                <div className="flex-1 bg-zinc-50 dark:bg-white/5 rounded-2xl p-6 border border-zinc-100 dark:border-white/5">
                    <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-zinc-400">
                        <Globe size={12} />
                        <span>Timezone: Asia/Kolkata (GMT+5:30)</span>
                    </div>
                    
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between items-start pb-4 border-b border-zinc-200 dark:border-white/5">
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300 w-24">Mon - Sat</span>
                            <div className="text-right text-zinc-600 dark:text-zinc-400 font-mono">
                                <div className="mb-1">14:00 - 19:00</div>
                                <div>23:00 - 05:00 <span className="text-[10px] text-zinc-400">(Next Day)</span></div>
                            </div>
                        </div>
                        <div className="flex justify-between items-start">
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300 w-24">Sunday</span>
                            <div className="text-right text-zinc-600 dark:text-zinc-400 font-mono">
                                <div className="mb-1">16:00 - 18:00</div>
                                <div>23:00 - 05:30 <span className="text-[10px] text-zinc-400">(Next Day)</span></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <p className="mt-4 text-xs text-center text-zinc-400">
                    * Status updates automatically based on your local time relative to our support center.
                </p>
            </motion.div>

            {/* 3. TELEGRAM */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-[2rem] border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A] shadow-xl flex flex-col h-full"
            >
                <div className="flex items-center gap-4 mb-8">
                    <span className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <MessageCircle size={24} />
                    </span>
                    <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Community</h3>
                        <p className="text-xs font-medium text-zinc-500 mt-0.5">Quick chat & updates</p>
                    </div>
                </div>
                <div className="space-y-4 flex-1">
                    {HELP_CONTENT.telegram.map((tg) => (
                    <a
                        key={tg.title}
                        href={tg.href}
                        target="_blank"
                        rel="noreferrer"
                        className="block p-4 rounded-xl border border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-white/[0.02] hover:bg-cyan-50 dark:hover:bg-cyan-900/10 hover:border-cyan-500/30 transition-all group/item"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {tg.icon && <tg.icon className="w-5 h-5 text-zinc-400 group-hover/item:text-cyan-500 transition-colors" />}
                                <span className="font-semibold text-zinc-900 dark:text-white">{tg.title}</span>
                            </div>
                            <ExternalLink className="w-4 h-4 text-zinc-300 group-hover/item:text-cyan-500" />
                        </div>
                    </a>
                    ))}
                </div>
            </motion.div>

            {/* 4. EMAILS */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-[2rem] border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A] shadow-xl flex flex-col h-full"
            >
                <div className="flex items-center gap-4 mb-8">
                    <span className="p-4 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                        <Mail size={24} />
                    </span>
                    <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Direct Email</h3>
                        <p className="text-xs font-medium text-zinc-500 mt-0.5">Business inquiries</p>
                    </div>
                </div>
                <div className="space-y-4 flex-1">
                    {HELP_CONTENT.emails.map((mail) => (
                    <a
                        key={mail.title}
                        href={mail.href}
                        className="flex flex-col p-4 rounded-xl border border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-white/[0.02] hover:bg-purple-50 dark:hover:bg-purple-900/10 hover:border-purple-500/30 transition-all group/item"
                    >
                        <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-1">{mail.title}</span>
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-white group-hover/item:text-purple-600 dark:group-hover/item:text-purple-400 transition-colors">
                                {mail.label}
                            </span>
                            <ArrowRight className="w-4 h-4 text-zinc-300 group-hover/item:text-purple-500" />
                        </div>
                    </a>
                    ))}
                </div>
            </motion.div>
          </div>
        </div>

        {/* --- TERMS OF SERVICE BANNER --- */}
        <div className="flex justify-center pb-16">
            <motion.a 
                href="/terms"
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative flex flex-col md:flex-row items-center gap-8 p-10 md:p-12 rounded-[2.5rem] border border-zinc-200 dark:border-white/5 bg-gradient-to-br from-white via-zinc-50 to-white dark:from-[#0A0A0A] dark:via-[#0F0F0F] dark:to-[#0A0A0A] shadow-2xl shadow-zinc-200/50 dark:shadow-black/60 max-w-5xl w-full overflow-hidden"
            >
                {/* Decoration */}
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute left-0 bottom-0 h-full w-1/2 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 p-6 rounded-3xl bg-zinc-100 dark:bg-white/5 text-zinc-900 dark:text-white group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors duration-300 shadow-inner">
                    <FileText size={42} strokeWidth={1.5} />
                </div>
                
                <div className="relative z-10 flex-1 text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-3">
                        Terms & Policies
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
                        Review our Terms of Service, Privacy Policy, and Acceptable Use Policy to understand your rights and responsibilities.
                    </p>
                </div>

                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 border-zinc-200 dark:border-white/10 group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-6 h-6" />
                </div>
            </motion.a>
        </div>

      </motion.section>
    </main>
  );
}