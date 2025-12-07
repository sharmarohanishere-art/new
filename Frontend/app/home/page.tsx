'use client';

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Pricing from "@/components/home/Pricing";
import Wizard from "@/components/home/Wizard";
import { HOME_COPY } from "@/lib/content";
import type { Plan } from "@/lib/pricing";

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <main className="min-h-screen bg-zinc-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))]">
      <AnimatePresence>
        {selectedPlan && (
          <Wizard
            plan={selectedPlan}
            onClose={() => setSelectedPlan(null)}
          />
        )}
      </AnimatePresence>
      
      {/* HERO SECTION */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              {HOME_COPY.hero.status}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              {HOME_COPY.hero.title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">
                {HOME_COPY.hero.highlight}
              </span>
            </h1>
            
            <p className="text-lg text-zinc-400 mb-8 max-w-lg leading-relaxed">
              {HOME_COPY.hero.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-zinc-200 transition-colors">
                {HOME_COPY.hero.cta}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {HOME_COPY.hero.features.map((feature, i) => (
              <div key={i} className="p-6 bg-zinc-900/30 border border-white/5 rounded-xl hover:border-zinc-700 transition-colors">
                <feature.icon className="w-8 h-8 text-zinc-400 mb-4" />
                <h3 className="font-bold text-zinc-200">{feature.title}</h3>
                <p className="text-sm text-zinc-500 mt-1">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS BANNER */}
      <section className="border-y border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap justify-center md:justify-between gap-8 text-zinc-400">
          <span className="font-mono text-sm uppercase tracking-widest opacity-50">
            {HOME_COPY.regionsBanner.label}
          </span>
          <div className="flex gap-8">
            {HOME_COPY.regionsBanner.locations.map((loc) => (
              <div key={loc.city} className="flex items-center gap-2">
                <span className="text-lg">{loc.flag}</span>
                <span className="font-medium text-zinc-300">{loc.city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pass the state setter to the Pricing component */}
      <Pricing onSelectPlan={setSelectedPlan} />
    </main>
  );
}
