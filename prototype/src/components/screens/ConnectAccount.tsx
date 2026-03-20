"use client";

import { motion } from "framer-motion";
import ClawCharacter from "../ClawCharacter";

interface ConnectAccountProps {
  focus: string;
  onConnect: () => void;
  onSkip: () => void;
}

const focusContent: Record<string, { icon: string; service: string; cta: string; desc: string }> = {
  email: {
    icon: "📧",
    service: "Gmail",
    cta: "Connect Gmail",
    desc: "Let me read your inbox so I can help organize your day.",
  },
  shopping: {
    icon: "🛒",
    service: "browsing history",
    cta: "Enable Price Tracking",
    desc: "Let me watch prices on sites you visit so I can find you deals.",
  },
  research: {
    icon: "📰",
    service: "news sources",
    cta: "Connect News Sources",
    desc: "Let me learn which topics matter to you so I can curate your feed.",
  },
};

export default function ConnectAccount({ focus, onConnect, onSkip }: ConnectAccountProps) {
  const content = focusContent[focus] || focusContent.email;

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-radial"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.4 }}
    >
      {/* Claw */}
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <ClawCharacter size="md" mood="neutral" />
      </motion.div>

      {/* Message */}
      <motion.div
        className="text-center mt-6 mb-8 max-w-sm"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
          <span>{content.icon}</span>
          <span>First Skill</span>
        </div>
        <p className="text-lg text-foreground/90 leading-relaxed">
          &ldquo;{content.desc}&rdquo;
        </p>
      </motion.div>

      {/* Connect button */}
      <motion.button
        className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-background font-semibold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 cursor-pointer"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onConnect}
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
        {content.cta}
      </motion.button>

      {/* Trust signals */}
      <motion.div
        className="mt-6 space-y-2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-2 text-sm text-muted">
          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Read-only access. I can never send or delete.</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>You&apos;re always in control. Disconnect anytime.</span>
        </div>
      </motion.div>

      {/* Skip */}
      <motion.button
        className="mt-6 text-sm text-muted/60 hover:text-muted transition-colors cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        onClick={onSkip}
      >
        Skip for now
      </motion.button>
    </motion.div>
  );
}
