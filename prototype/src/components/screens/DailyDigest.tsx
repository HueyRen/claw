"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ClawCharacter from "../ClawCharacter";

interface DailyDigestProps {
  onRestart: () => void;
}

const emailSummary = [
  { from: "Sarah Chen", subject: "Q2 Planning — need your section by Wed", urgent: true, time: "8:12 AM" },
  { from: "Mark Rivera", subject: "RE: Loved the proposal. Two questions...", urgent: false, time: "7:45 AM" },
  { from: "HR Benefits", subject: "REMINDER: Open enrollment closes TODAY", urgent: true, time: "6:00 AM" },
];

const newsletters = [
  { source: "Morning Brew", summary: "Fed holds rates steady; tech earnings beat expectations" },
  { source: "TLDR", summary: "GPT-5 rumored for April; GitHub Copilot gets agents" },
  { source: "Stratechery", summary: "Why Apple's AI strategy is actually working" },
];

const schedule = [
  { time: "10:00", event: "Team Standup", duration: "30m", type: "recurring" },
  { time: "12:30", event: "Lunch with Alex", duration: "1h", type: "personal" },
  { time: "3:00", event: "Q2 Planning Session", duration: "1h", type: "important" },
];

const suggestedActions = [
  {
    id: 1,
    icon: "📧",
    action: "Reply to Mark Rivera",
    detail: "Draft: \"Thanks Mark! Happy to clarify — I'll send details by EOD.\"",
    type: "suggest",
  },
  {
    id: 2,
    icon: "⚠️",
    action: "HR Benefits deadline is TODAY",
    detail: "Open enrollment form — takes ~5 minutes",
    type: "urgent",
  },
  {
    id: 3,
    icon: "📝",
    action: "Prep Q2 Planning section",
    detail: "Meeting at 3 PM. Sarah asked for your input.",
    type: "remind",
  },
];

export default function DailyDigest({ onRestart }: DailyDigestProps) {
  const [dismissedActions, setDismissedActions] = useState<number[]>([]);
  const [approvedActions, setApprovedActions] = useState<number[]>([]);

  const handleApprove = (id: number) => {
    setApprovedActions((prev) => [...prev, id]);
  };

  const handleDismiss = (id: number) => {
    setDismissedActions((prev) => [...prev, id]);
  };

  const today = new Date();
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <motion.div
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="bg-gradient-radial border-b border-card-border">
        <div className="max-w-lg mx-auto px-6 pt-8 pb-6">
          <motion.div
            className="flex items-center justify-between mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <h1 className="text-2xl font-bold text-foreground">Good morning, Sarah</h1>
              <p className="text-sm text-muted">{dayNames[today.getDay()]}, {monthNames[today.getMonth()]} {today.getDate()}</p>
            </div>
            <ClawCharacter size="sm" mood="happy" level={2} />
          </motion.div>

          {/* Claw status */}
          <motion.div
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/5 border border-primary/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <p className="text-xs text-primary">
              I&apos;ve been working while you slept. 3 new patterns detected.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 py-6 space-y-5">

        {/* Email Summary */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm text-foreground flex items-center gap-2">
              <span className="text-base">📧</span> Email Summary
            </h2>
            <span className="text-xs text-muted">3 need reply · 12 archived</span>
          </div>
          <div className="space-y-2">
            {emailSummary.map((email, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl bg-card border border-card-border"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                  {email.from.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-foreground truncate">{email.from}</span>
                    {email.urgent && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium shrink-0">
                        Urgent
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted mt-0.5 truncate">{email.subject}</p>
                </div>
                <span className="text-[10px] text-muted/60 shrink-0">{email.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Newsletter Digest — NEW SKILL */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm text-foreground flex items-center gap-2">
              <span className="text-base">📰</span> Newsletter Digest
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                NEW SKILL
              </span>
            </h2>
          </div>
          <div className="space-y-2">
            {newsletters.map((nl, i) => (
              <motion.div
                key={i}
                className="p-3 rounded-xl bg-card border border-card-border"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <span className="text-xs font-semibold text-accent">{nl.source}</span>
                <p className="text-sm text-foreground/80 mt-0.5">{nl.summary}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Today's Schedule */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm text-foreground flex items-center gap-2">
              <span className="text-base">📅</span> Today&apos;s Schedule
            </h2>
          </div>
          <div className="relative pl-4 border-l-2 border-card-border space-y-3">
            {schedule.map((event, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full -ml-[1.32rem] shrink-0 ${
                    event.type === "important"
                      ? "bg-red-400"
                      : event.type === "personal"
                        ? "bg-blue-400"
                        : "bg-muted"
                  }`}
                />
                <span className="text-xs font-mono text-muted w-10 shrink-0">{event.time}</span>
                <span className="text-sm text-foreground">{event.event}</span>
                <span className="text-xs text-muted">({event.duration})</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Suggested Actions — INTERACTIVE */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm text-foreground flex items-center gap-2">
              <span className="text-base">⚡</span> Suggested Actions
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
              SUGGEST MODE
            </span>
          </div>
          <div className="space-y-2">
            {suggestedActions.map((action) => {
              const isApproved = approvedActions.includes(action.id);
              const isDismissed = dismissedActions.includes(action.id);

              if (isDismissed) return null;

              return (
                <motion.div
                  key={action.id}
                  className={`p-3 rounded-xl border transition-all ${
                    isApproved
                      ? "bg-success/5 border-success/20"
                      : action.type === "urgent"
                        ? "bg-red-500/5 border-red-500/20"
                        : "bg-card border-card-border"
                  }`}
                  layout
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-sm">{action.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{action.action}</p>
                      <p className="text-xs text-muted mt-0.5">{action.detail}</p>
                    </div>
                  </div>

                  {!isApproved ? (
                    <div className="flex gap-2 ml-6">
                      <button
                        className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors cursor-pointer"
                        onClick={() => handleApprove(action.id)}
                      >
                        {action.type === "suggest" ? "Send draft" : "Open"}
                      </button>
                      <button
                        className="text-xs px-3 py-1.5 rounded-lg text-muted hover:text-foreground transition-colors cursor-pointer"
                        onClick={() => handleDismiss(action.id)}
                      >
                        Dismiss
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 ml-6 text-xs text-success">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      Done! Claw is learning from your preferences.
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Claw learning prompt */}
        <motion.section
          className="pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm">🎯</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">New Training Mission Available</p>
                <p className="text-xs text-muted">I noticed you check LinkedIn every morning...</p>
              </div>
            </div>
            <p className="text-sm text-foreground/80 ml-11">
              Want me to surface important posts and messages in your brief?
            </p>
            <div className="flex gap-2 ml-11 mt-2">
              <button className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors cursor-pointer">
                Teach me!
              </button>
              <button className="text-xs px-3 py-1.5 rounded-lg text-muted hover:text-foreground transition-colors cursor-pointer">
                Later
              </button>
            </div>
          </div>
        </motion.section>

        {/* Activity Log — Transparency */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm text-foreground flex items-center gap-2">
              <span className="text-base">📋</span> Activity Log
            </h2>
            <span className="text-[10px] text-muted/60">Last 8 hours</span>
          </div>
          <div className="space-y-1.5">
            {[
              { time: "6:02 AM", action: "Scanned 47 new emails → sorted into 3 urgent, 12 newsletters, 32 low priority", icon: "📧" },
              { time: "6:03 AM", action: "Summarized 3 newsletters into daily digest", icon: "📰" },
              { time: "6:05 AM", action: "Synced calendar — found 3 events for today", icon: "📅" },
              { time: "6:06 AM", action: "Drafted reply to Mark Rivera (waiting for your review)", icon: "✏️" },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-2 text-xs">
                <span className="text-[10px] font-mono text-muted/50 w-14 shrink-0 pt-0.5">{log.time}</span>
                <span className="text-muted/40 pt-0.5">{log.icon}</span>
                <span className="text-muted/70">{log.action}</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-muted/40 mt-2 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            All actions are read-only. Protected by Norton WebShield.
          </p>
        </motion.section>

        {/* XP Bar at bottom */}
        <motion.div
          className="pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex items-center justify-between text-xs text-muted mb-1.5">
            <span className="flex items-center gap-1">
              <span className="text-accent">★</span> Level 2
            </span>
            <span>420 / 500 XP</span>
          </div>
          <div className="h-2 rounded-full bg-card border border-card-border overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-amber-400"
              initial={{ width: "50%" }}
              animate={{ width: "84%" }}
              transition={{ duration: 1, delay: 1.3 }}
            />
          </div>
          <p className="text-[10px] text-muted/50 text-center mt-2">
            80 XP until Level 3 — Unlock ACT mode
          </p>
        </motion.div>

        {/* Restart demo button */}
        <motion.div
          className="pb-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <button
            className="text-xs text-muted/40 hover:text-muted transition-colors cursor-pointer"
            onClick={onRestart}
          >
            ↺ Restart demo
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
