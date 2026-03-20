"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import ClawCharacter from "../ClawCharacter";

interface LearningProps {
  focus: string;
  onComplete: () => void;
}

const learningSteps = [
  { text: "Connecting to your account...", delay: 800 },
  { text: "Reading today's data...", delay: 1200 },
  { text: "Analyzing patterns...", delay: 1500 },
  { text: "Preparing your first brief!", delay: 800 },
];

export default function Learning({ focus, onComplete }: LearningProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let totalDelay = 0;
    learningSteps.forEach((step, index) => {
      totalDelay += step.delay;
      const t = setTimeout(() => {
        setCurrentStep(index + 1);
        setProgress(((index + 1) / learningSteps.length) * 100);
      }, totalDelay);
      return () => clearTimeout(t);
    });

    const completeTimer = setTimeout(onComplete, totalDelay + 600);
    return () => clearTimeout(completeTimer);
  }, [onComplete]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-radial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Claw scanning */}
      <motion.div
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ClawCharacter size="lg" mood="thinking" />
      </motion.div>

      {/* Status text */}
      <motion.h2
        className="text-xl font-semibold mt-8 mb-6 text-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Learning about your world...
      </motion.h2>

      {/* Progress bar */}
      <div className="w-full max-w-xs mb-6">
        <div className="h-2 rounded-full bg-card border border-card-border overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-right text-xs text-muted mt-1">{Math.round(progress)}%</p>
      </div>

      {/* Step list */}
      <div className="w-full max-w-xs space-y-2">
        {learningSteps.map((step, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3 text-sm"
            initial={{ opacity: 0, x: -10 }}
            animate={
              i < currentStep
                ? { opacity: 1, x: 0 }
                : { opacity: 0.3, x: 0 }
            }
            transition={{ duration: 0.3 }}
          >
            {i < currentStep ? (
              <svg className="w-4 h-4 text-success shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <div className="w-4 h-4 rounded-full border border-muted/30 shrink-0" />
            )}
            <span className={i < currentStep ? "text-foreground" : "text-muted/50"}>
              {step.text}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
