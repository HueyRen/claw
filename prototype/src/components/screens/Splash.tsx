"use client";

import { motion } from "framer-motion";

interface SplashProps {
  onStart: () => void;
}

export default function Splash({ onStart }: SplashProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-radial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo / brand hint */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center shadow-2xl shadow-primary/30">
          <span className="text-4xl">🦞</span>
        </div>
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-primary via-emerald-300 to-primary bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Raise Your Claw
      </motion.h1>

      <motion.p
        className="text-muted text-center mb-10 max-w-xs"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        How a regular user gives context to their NeoClaw — through value, not setup.
      </motion.p>

      {/* Framework preview */}
      <motion.div
        className="w-full max-w-sm space-y-3 mb-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="p-3 rounded-xl bg-card/50 border border-card-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm">🪜</div>
            <div>
              <p className="text-sm font-semibold text-foreground">Trust Ladder</p>
              <p className="text-xs text-muted">Observe → Suggest → Act</p>
            </div>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-card/50 border border-card-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-sm">🎯</div>
            <div>
              <p className="text-sm font-semibold text-foreground">Action Wedge</p>
              <p className="text-xs text-muted">Repetitive + Delegatable + Verifiable</p>
            </div>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-card/50 border border-card-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-sm">🎮</div>
            <div>
              <p className="text-sm font-semibold text-foreground">Train, Don&apos;t Configure</p>
              <p className="text-xs text-muted">Every training moment delivers immediate value</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.button
        className="px-8 py-4 rounded-2xl bg-primary text-background font-semibold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25 cursor-pointer"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
      >
        Experience the Prototype →
      </motion.button>

      {/* Attribution */}
      <motion.p
        className="text-[11px] text-muted/40 mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        Design Challenge by Hengyi Ren · March 2026
      </motion.p>
    </motion.div>
  );
}
