"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <style jsx global>{`
        [data-role="navbar"],
        [data-role="promo-bar"],
        [data-role="promo-spacer"],
        [data-role="popup"],
        [data-role="footer"],
        [data-role="preloader"] {
          display: none !important;
        }
      `}</style>
      {/* Background orbs */}
      <motion.div
        className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8rem] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]"
        animate={{ scale: [0.9, 1.05, 0.9] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100 shadow-lg"
        >
          <Sparkles className="h-4 w-4 text-blue-300" />
          Page Not Found
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-6xl sm:text-7xl font-extrabold tracking-tight"
        >
          404
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300"
        >
          The page you’re looking for drifted off into the cloud. Let’s guide you back to safety.
        </motion.p>

        {/* Floating compass card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 200, damping: 18 }}
          className="mt-8 w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl"
        >
          <div className="flex items-center gap-4 px-5 py-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-md" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-900/40">
                <Compass className="h-6 w-6" />
              </div>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">Need a waypoint?</p>
              <p className="text-xs text-slate-300">Head back home or jump into pricing.</p>
            </div>
          </div>
          <div className="flex gap-3 bg-white/5 px-5 py-4">
            <Link
              href="/"
              className="flex-1 rounded-lg bg-white text-slate-900 px-4 py-2 text-sm font-bold shadow hover:bg-slate-100 transition"
            >
              Back to Home
            </Link>
            <Link
              href="/help"
              className="flex-1 rounded-lg border border-white/20 bg-transparent px-4 py-2 text-sm font-bold text-white hover:border-white/40 transition"
            >
              Help
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-xs uppercase tracking-[0.3em] text-slate-400"
        >
          FlashRDP • Secure • Fast • Reliable
        </motion.div>
      </div>
    </div>
  );
}
