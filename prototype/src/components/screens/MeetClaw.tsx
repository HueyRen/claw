"use client";

import { motion } from "framer-motion";
import ClawCharacter from "../ClawCharacter";

interface MeetClawProps {
  onChoose: (focus: string) => void;
}

const focusOptions = [
  {
    id: "email",
    icon: "📧",
    title: "Email & Calendar",
    desc: "Summarize emails, prep for meetings, manage your day",
  },
  {
    id: "shopping",
    icon: "🛒",
    title: "Shopping & Deals",
    desc: "Track prices, find deals, manage subscriptions",
  },
  {
    id: "research",
    icon: "📰",
    title: "News & Research",
    desc: "Curate news, summarize articles, track topics",
  },
];

export default function MeetClaw({ onChoose }: MeetClawProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-radial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      {/* Claw character */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
      >
        <ClawCharacter size="lg" mood="happy" />
      </motion.div>

      {/* Greeting */}
      <motion.div
        className="text-center mt-6 mb-8 max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-emerald-300 bg-clip-text text-transparent">
          Hi! I&apos;m your Claw.
        </h1>
        <p className="text-muted text-lg leading-relaxed">
          Teach me what matters to you, and I&apos;ll get better every day.
        </p>
      </motion.div>

      {/* Question */}
      <motion.p
        className="text-foreground/80 text-sm font-medium uppercase tracking-wider mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        What should I learn first?
      </motion.p>

      {/* Focus cards */}
      <div className="grid gap-3 w-full max-w-sm">
        {focusOptions.map((option, i) => (
          <motion.button
            key={option.id}
            className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 text-left group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChoose(option.id)}
          >
            <span className="text-3xl group-hover:scale-110 transition-transform">
              {option.icon}
            </span>
            <div>
              <h3 className="font-semibold text-foreground">{option.title}</h3>
              <p className="text-sm text-muted">{option.desc}</p>
            </div>
            <svg
              className="w-5 h-5 text-muted group-hover:text-primary ml-auto transition-colors shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        ))}
      </div>

      {/* Subtle footer */}
      <motion.p
        className="text-muted/50 text-xs mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        You can always teach me more later
      </motion.p>
    </motion.div>
  );
}
