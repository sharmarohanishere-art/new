"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Server, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { WIZARD_COPY, type WizardLocation, type WizardOption } from "@/lib/content";
import type { Plan } from "@/lib/pricing";

type WizardProps = {
  plan: Plan;
  onClose: () => void;
};

export default function Wizard({ plan, onClose }: WizardProps) {
  const [step, setStep] = useState(1);
  const [selectedOS, setSelectedOS] = useState<WizardOption>(WIZARD_COPY.osOptions[0]);
  const [selectedLoc, setSelectedLoc] = useState<WizardLocation>(WIZARD_COPY.locations[0]);
  const [progress, setProgress] = useState(0);

  // Simulate "Provisioning" Progress
  useEffect(() => {
    if (step === 3) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return Math.min(prev + Math.random() * 15, 100); // Random speed
        });
      }, 400);
      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Wizard Modal */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Server className="text-green-500 w-5 h-5" />
              Configure Server
            </h2>
            <p className="text-sm text-zinc-400">Deploying: <span className="text-white font-mono">{plan.name}</span></p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-zinc-500" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 overflow-y-auto min-h-[300px]">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: OS SELECTION */}
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-lg font-medium mb-4">1. Select Operating System</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {WIZARD_COPY.osOptions.map((os) => (
                    <button
                      key={os.id}
                      onClick={() => setSelectedOS(os)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedOS.id === os.id 
                          ? 'border-green-500 bg-green-500/10 ring-1 ring-green-500' 
                          : 'border-zinc-800 bg-zinc-950/50 hover:border-zinc-700'
                      }`}
                    >
                      <div className="text-2xl mb-2">{os.icon}</div>
                      <div className="font-bold text-sm">{os.name}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: LOCATION */}
            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-lg font-medium mb-4">2. Select Region</h3>
                <div className="grid gap-4">
                  {WIZARD_COPY.locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setSelectedLoc(loc)}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        selectedLoc.id === loc.id 
                          ? 'border-green-500 bg-green-500/10 ring-1 ring-green-500' 
                          : 'border-zinc-800 bg-zinc-950/50 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{loc.flag}</span>
                        <div className="text-left">
                          <div className="font-bold">{loc.city}</div>
                          <div className="text-xs text-zinc-500">{loc.country} • Low Latency</div>
                        </div>
                      </div>
                      {selectedLoc.id === loc.id && <CheckCircle2 className="text-green-500 w-5 h-5" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 3: DEPLOYMENT */}
            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                {progress < 100 ? (
                  <>
                    <Loader2 className="w-16 h-16 text-green-500 animate-spin mx-auto mb-6" />
                    <h3 className="text-2xl font-bold mb-2">{WIZARD_COPY.provisioning.heading}</h3>
                    <p className="text-zinc-400 mb-8">Allocating resources in {selectedLoc.city}...</p>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden mb-2">
                      <div 
                        className="bg-green-500 h-full transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    
                    {/* Terminal Logs */}
                    <div className="font-mono text-xs text-zinc-500 text-left pl-2">
                      <p>{progress > 20 && WIZARD_COPY.provisioning.logMessages[0](selectedOS.name)}</p>
                      <p>{progress > 50 && WIZARD_COPY.provisioning.logMessages[1](selectedOS.name)}</p>
                      <p>{progress > 80 && WIZARD_COPY.provisioning.logMessages[2](selectedOS.name)}</p>
                    </div>
                  </>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{WIZARD_COPY.provisioning.successTitle}</h3>
                    <p className="text-zinc-400 mb-8">{WIZARD_COPY.provisioning.successSubtitle}</p>
                    <button onClick={onClose} className="bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-zinc-200 w-full md:w-auto">
                      Go to Dashboard
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        {step < 3 && (
          <div className="p-6 border-t border-white/5 flex justify-between bg-zinc-950/30">
            <button 
              onClick={() => step > 1 ? setStep(step - 1) : onClose()}
              className="text-zinc-400 hover:text-white font-medium px-4"
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button 
              onClick={() => setStep(step + 1)}
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg shadow-green-900/20"
            >
              {step === 2 ? 'Deploy Now' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
