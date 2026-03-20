"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ClawCharacter from "../ClawCharacter";

interface TrainingMissionProps {
  focus: string;
  onComplete: () => void;
}

const missions: Record<string, { observation: string; skill: string; desc: string }> = {
  email: {
    observation: "I noticed you get newsletters from 5 different sources every morning.",
    skill: "Newsletter Summarizer",
    desc: "Summarize them into a 2-minute read in your daily brief?",
  },
  shopping: {
    observation: "I noticed you visit Amazon and Best Buy almost every day.",
    skill: "Deal Finder",
    desc: "Track prices on items you view and alert you when they drop?",
  },
  research: {
    observation: "I noticed you read AI and tech news from 4 different sources.",
    skill: "News Curator",
    desc: "Create a personalized digest from your top sources each morning?",
  },
};

export default function TrainingMission({ focus, onComplete }: TrainingMissionProps) {
  const [stage, setStage] = useState<"ask" | "celebrate">("ask");
  const mission = missions[focus] || missions.email;

  const handleAccept = () => {
    setStage("celebrate");
    setTimeout(onComplete, 2500);
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-radial"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.4 }}
    >
      <AnimatePresence mode="wait">
        {stage === "ask" ? (
          <motion.div
            key="ask"
            className="flex flex-col items-center w-full max-w-sm"
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {/* Mission badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-semibold mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              🎯 Training Mission
            </motion.div>

            {/* Claw */}
            <ClawCharacter size="md" mood="neutral" />

            {/* Observation */}
            <motion.div
              className="mt-6 mb-4 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-foreground/80 text-base leading-relaxed mb-2">
                &ldquo;{mission.observation}&rdquo;
              </p>
              <p className="text-foreground text-lg font-medium">
                {mission.desc}
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              className="flex gap-3 mt-6 w-full"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                className="flex-1 py-3.5 rounded-2xl bg-primary text-background font-semibold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleAccept}
              >
                Yes!
              </motion.button>
              <motion.button
                className="px-6 py-3.5 rounded-2xl bg-card border border-card-border text-muted font-medium hover:text-foreground hover:border-foreground/20 transition-colors cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onComplete}
              >
                Not now
              </motion.button>
            </motion.div>

            {/* XP preview */}
            <motion.div
              className="mt-8 w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center justify-between text-xs text-muted mb-1.5">
                <span>Level 1</span>
                <span>150 / 500 XP</span>
              </div>
              <div className="h-2.5 rounded-full bg-card border border-card-border overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-accent to-amber-400 w-[30%]" />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="celebrate"
            className="flex flex-col items-center w-full max-w-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
          >
            {/* Celebrating Claw */}
            <ClawCharacter size="lg" mood="celebrating" />

            {/* Success message */}
            <motion.div
              className="text-center mt-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-accent mb-2">
                New skill learned!
              </h2>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium mb-4">
                ✨ {mission.skill}
              </div>
            </motion.div>

            {/* XP gain animation */}
            <motion.div
              className="text-3xl font-bold text-accent mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.5 }}
            >
              +100 XP
            </motion.div>

            {/* Updated XP bar */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center justify-between text-xs text-muted mb-1.5">
                <span>Level 1</span>
                <span>250 / 500 XP</span>
              </div>
              <div className="h-2.5 rounded-full bg-card border border-card-border overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-amber-400"
                  initial={{ width: "30%" }}
                  animate={{ width: "50%" }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                />
              </div>
            </motion.div>

            {/* Skills list */}
            <motion.div
              className="mt-6 w-full space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <p className="text-xs text-muted uppercase tracking-wider font-medium">Your Claw can now:</p>
              {["Read your email", "Organize your calendar", mission.skill].map((skill, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4 text-success shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className={i === 2 ? "text-accent font-medium" : "text-foreground"}>
                    {skill}
                    {i === 2 && <span className="text-xs text-accent/60 ml-2">NEW</span>}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
