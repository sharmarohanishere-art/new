"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { REGIONS, PLANS, type Plan } from "@/lib/pricing";
import { Construction } from "lucide-react";
import PingBadge from "./PingBadge";

type PricingProps = {
  onSelectPlan?: (plan: Plan) => void;
};

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [activeLoc, setActiveLoc] = useState(REGIONS[0].id);
  const activePlans: Plan[] = PLANS[activeLoc] ?? [];

  return (
    // UPDATED: Section Background (White / Dark Black)
    <section id="pricing" className="py-24 px-6 bg-white dark:bg-[#050505] relative transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <div className="text-blue-600 dark:text-blue-500 font-bold tracking-wider text-sm mb-4 uppercase">Pricing</div>
          {/* UPDATED: Heading Color */}
          <h2 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Choose Your Perfect Plan</h2>
          {/* UPDATED: Subtitle Color */}
          <p className="text-zinc-600 dark:text-zinc-400">High-performance servers with full admin access, instant setup, and 24/7 support</p>
        </div>

        {/* Region Slider */}
        <div className="flex justify-center mb-12">
          {/* UPDATED: Container Background & Border */}
          <div className="bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-full inline-flex flex-wrap justify-center gap-2 border border-zinc-200 dark:border-white/10 relative shadow-inner">
            {REGIONS.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveLoc(loc.id)}
                // UPDATED: Inactive Text Colors
                className={`relative z-10 flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-sm font-bold transition-colors duration-300 ${
                  activeLoc === loc.id 
                    ? 'text-white' // Active text is always white (on blue pill)
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                {activeLoc === loc.id && (
                  <motion.div
                    layoutId="activeRegionTab"
                    className="absolute inset-0 bg-blue-600 rounded-full shadow-lg shadow-blue-500/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <span className="relative z-10 text-lg leading-none">{loc.flag}</span>
                <span className="relative z-10">{loc.name}</span>
                
                {/* --- TOGGLE LOGIC --- */}
                {loc.showPing && loc.testUrl ? (
                  <span className="relative z-10 opacity-80 hidden md:inline-block">
                     <PingBadge url={loc.testUrl} />
                  </span>
                ) : (
                  <span className="relative z-10 text-[10px] font-normal opacity-60 hidden md:inline-block ml-1">
                    ({loc.ping})
                  </span>
                )}

              </button>
            ))}
          </div>
        </div>

        {/* --- Table Content --- */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activePlans.length > 0 ? (
              <motion.div 
                key="table"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                // UPDATED: Table Container Background & Border
                className="rounded-2xl border border-zinc-200 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-900/20 backdrop-blur-sm overflow-hidden"
              >
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left border-collapse">
                  <thead>
                    {/* UPDATED: Header Background & Text */}
                    <tr className="border-b border-zinc-200 dark:border-white/10 text-xs font-bold text-zinc-600 dark:text-zinc-500 uppercase tracking-wider bg-zinc-100/50 dark:bg-zinc-900/50">
                      <th className="py-5 px-6">Plan</th>
                      <th className="py-5 px-6">CPU</th>
                      <th className="py-5 px-6">RAM</th>
                      <th className="py-5 px-6">Storage</th>
                      <th className="py-5 px-6">Uplink</th>
                      <th className="py-5 px-6">Bandwidth</th>
                      <th className="py-5 px-6">Price</th>
                      <th className="py-5 px-6"></th>
                    </tr>
                  </thead>
                  
                    <motion.tbody
                      key={activeLoc}
                      initial="hidden"
                      animate="visible"
                      variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                      // UPDATED: Default Body Text Color
                      className="text-zinc-700 dark:text-zinc-300 text-sm"
                    >
                      {activePlans.map((plan) => (
                        <motion.tr
                          key={plan.id}
                          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                          // UPDATED: Row Border & Hover
                          className="border-b border-zinc-200 dark:border-white/5 group hover:bg-blue-500/[0.03] transition-colors"
                        >
                          <td className="py-6 px-6">
                            {/* UPDATED: Plan Name Color */}
                            <div className="font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{plan.name}</div>
                            <div className="flex items-center gap-1.5 text-[10px] mt-1.5 font-medium">
                              <span className={`w-1.5 h-1.5 rounded-full ${plan.status === 'Available' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} /> 
                              <span className={plan.status === 'Available' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}>
                                {plan.status === 'Available' ? 'Instantly Available' : plan.status}
                              </span>
                            </div>
                          </td>
                          {/* UPDATED: CPU Color */}
                          <td className="py-6 px-6 font-medium text-zinc-900 dark:text-white">{plan.cpu}</td>
                          <td className="py-6 px-6">{plan.ram}</td>
                          <td className="py-6 px-6">{plan.storage}</td>
                          <td className="py-6 px-6">{plan.uplink}</td>
                          <td className="py-6 px-6">{plan.bandwidth}</td>
                          {/* UPDATED: Price Color */}
                          <td className="py-6 px-6 text-zinc-900 dark:text-white font-bold text-lg">
                            {plan.currency}{plan.price}<span className="text-xs text-zinc-500 font-normal">/mo</span>
                          </td>
                          <td className="py-6 px-6 text-right">
                            <button 
                              disabled={plan.status !== 'Available'}
                              onClick={() => onSelectPlan?.(plan)}
                              // UPDATED: Disabled Button State
                              className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${
                                plan.status === 'Available' 
                                  ? 'bg-blue-600 hover:bg-blue-500 text-white hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20' 
                                  : 'bg-zinc-200 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500 cursor-not-allowed'
                              }`}
                            >
                              {plan.status === 'Available' ? 'Purchase' : 'Restocking'}
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </motion.tbody>
                  </table>
                </div>
              </motion.div>
            ) : (
              // --- EMPTY STATE (COMING SOON) ---
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                // UPDATED: Background & Border
                className="flex flex-col items-center justify-center py-20 border border-zinc-200 dark:border-white/5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/20 backdrop-blur-sm"
              >
                {/* UPDATED: Icon Circle Background */}
                <div className="w-16 h-16 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-white/5 rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <Construction className="w-8 h-8 text-yellow-500" />
                </div>
                {/* UPDATED: Text Colors */}
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Region Coming Soon</h3>
                <p className="text-zinc-600 dark:text-zinc-400 max-w-md text-center">
                  We are currently deploying infrastructure in this region. 
                  Check back in a few days or join our waitlist for updates.
                </p>
                {/* UPDATED: Button (Inverted colors) */}
                <button className="mt-8 px-8 py-3 bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-zinc-200 font-bold rounded-lg transition-colors">
                  Notify Me
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
