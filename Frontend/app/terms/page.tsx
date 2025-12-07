"use client";

import { 
  BookOpen, 
  Info, 
  ChevronRight, 
  FileText, 
  Calendar, 
  Printer, 
  ShieldCheck,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { TERMS_CONTENT } from "@/lib/terms";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const contentAnimation = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: 10, transition: { duration: 0.2 } }
};

export default function TermsPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedFaqIndex, setSelectedFaqIndex] = useState(0);
  const selectedSection = TERMS_CONTENT.sections[selectedIndex];
  const faqSectionIndex = TERMS_CONTENT.sections.length - 1;

  // Helper to safely render content whether it's an array or string
  const renderParagraphs = (content: any) => {
    if (Array.isArray(content)) {
      return content.map((para: string, i: number) => (
        <p key={i} className="mb-4 text-zinc-600 dark:text-zinc-300 leading-7">
          {para}
        </p>
      ));
    }
    return <p className="mb-4 text-zinc-600 dark:text-zinc-300 leading-7">{content}</p>;
  };

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
      
      {/* BACKGROUND ELEMENTS - Grids removed, blobs kept */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-500 opacity-[0.03] blur-[100px]" />
        <div className="absolute left-0 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-purple-500 opacity-[0.03] blur-[100px]" />
      </div>

      {/* HERO SECTION */}
      <section className="relative z-10 border-b border-zinc-200 dark:border-white/5 bg-white/50 dark:bg-[#050505]/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold tracking-wide mb-6">
              <BookOpen className="w-3.5 h-3.5" />
              LEGAL CENTER
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-white dark:via-zinc-200 dark:to-zinc-500">
              {TERMS_CONTENT.hero.title}
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              {TERMS_CONTENT.hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* MAIN CONTENT GRID */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* SIDEBAR NAVIGATION (Sticky) */}
          <aside className="lg:col-span-3 lg:block">
            <div className="sticky top-24 space-y-8">
              
              {/* Table of Contents */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest px-2">
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {TERMS_CONTENT.sections.slice(0, TERMS_CONTENT.sections.length - 1).map((section) => {
                    const idx = TERMS_CONTENT.sections.indexOf(section);
                    const active = idx === selectedIndex;
                    return (
                      <button
                        key={section.title}
                        onClick={() => {
                          setSelectedIndex(idx);
                          setSelectedFaqIndex(0);
                        }}
                        className={`group flex items-center justify-between w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                          active
                            ? "bg-white dark:bg-white/10 text-blue-600 dark:text-white shadow-sm ring-1 ring-zinc-200 dark:ring-white/10"
                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-200"
                        }`}
                      >
                        <span className="truncate">{section.title}</span>
                        {active && (
                          <motion.div layoutId="activeDot" className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* FAQs Card */}
              <div className="rounded-2xl bg-white dark:bg-[#0A0A0A] border border-zinc-200 dark:border-white/5 p-5 shadow-sm">
                <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-500" />
                  FAQs
                </h3>
                <ul className="space-y-3">
                  {TERMS_CONTENT.sections[TERMS_CONTENT.sections.length - 1]?.points?.map((item, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedIndex(faqSectionIndex);
                          setSelectedFaqIndex(idx);
                        }}
                        className={`w-full flex items-center justify-between text-left text-sm transition-colors group ${
                          selectedIndex === faqSectionIndex && selectedFaqIndex === idx
                            ? "text-blue-600 dark:text-blue-300"
                            : "text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400"
                        }`}
                      >
                        <span className="truncate">{item.split("?")[0].replace(/^\d+\.\s*/, "")}?</span>
                        <ChevronRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </aside>

          {/* DOCUMENTATION CONTENT */}
          <div className="lg:col-span-9">
            <motion.div
              layout
              className="min-h-[600px] p-8 md:p-10 rounded-[2rem] border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A] shadow-xl shadow-zinc-200/50 dark:shadow-black/20 relative overflow-hidden"
            >
              {/* Top decoration line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-20" />

              <AnimatePresence mode="wait">
                <motion.article
                  key={selectedIndex}
                  variants={contentAnimation}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {/* Header Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-white/5 pb-6 mb-8">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      <FileText className="w-4 h-4" />
                      <span>SECTION {selectedIndex + 1}.0</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-white/5 px-3 py-1.5 rounded-full">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Updated: Nov 28, 2025</span>
                      </div>
                      <button className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors" title="Print this section">
                        <Printer className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl font-bold mb-6 text-zinc-900 dark:text-white">
                    {selectedSection.title}
                  </h2>

                  {/* Body Content */}
                  <div className="prose prose-zinc dark:prose-invert max-w-none">
                    {renderParagraphs((selectedSection as any).paragraphs || selectedSection.body)}
                  </div>

                  {/* Bullet Points */}
                  {Array.isArray((selectedSection as any).points) && (
                    (() => {
                      const points = (selectedSection as any).points as string[];
                      const displayPoints =
                        selectedIndex === faqSectionIndex && points?.length
                          ? [points[selectedFaqIndex]]
                          : points;
                      return (
                    <div className="mt-8 bg-zinc-50 dark:bg-white/5 rounded-xl p-6 border border-zinc-100 dark:border-white/5">
                       <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-4 uppercase tracking-wide opacity-80">
                        Key Points
                      </h4>
                      <ol className="space-y-3">
                        {displayPoints.map((point: string, i: number) => (
                          <li key={i} className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">
                              {selectedIndex === faqSectionIndex ? selectedFaqIndex + 1 : i + 1}
                            </span>
                            {point}
                          </li>
                        ))}
                      </ol>
                    </div>
                      );
                    })()
                  )}
                </motion.article>
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </main>
  );
}