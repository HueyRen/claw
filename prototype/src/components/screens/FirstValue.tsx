"use client";

import { motion } from "framer-motion";
import ClawCharacter from "../ClawCharacter";

interface FirstValueProps {
  focus: string;
  onContinue: () => void;
}

const emailInsights = [
  {
    icon: "📧",
    color: "text-red-400",
    bgColor: "bg-red-500/10 border-red-500/20",
    title: "3 emails need your reply",
    items: [
      { from: "Sarah Chen (Boss)", subject: "Q2 Planning — thoughts?", urgent: true },
      { from: "Mark Rivera (Client)", subject: "RE: Proposal feedback", urgent: false },
      { from: "HR Benefits", subject: "Open enrollment closes tomorrow!", urgent: true },
    ],
  },
  {
    icon: "📅",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10 border-blue-500/20",
    title: "2 meetings today",
    items: [
      { time: "10:00 AM", event: "Team Standup", duration: "30 min" },
      { time: "2:00 PM", event: "Client Review — Acme Corp", duration: "1 hour" },
    ],
  },
  {
    icon: "⚡",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10 border-amber-500/20",
    title: "1 action suggested",
    items: [
      { action: "HR Benefits enrollment closes tomorrow", priority: "Reply today to avoid missing deadline" },
    ],
  },
];

const shoppingInsights = [
  {
    icon: "🏷️",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10 border-emerald-500/20",
    title: "3 price drops detected",
    items: [
      { item: "Sony WH-1000XM5", was: "$399", now: "$279", save: "30% off" },
      { item: "Running Shoes (Nike)", was: "$130", now: "$89", save: "$41 off" },
      { item: "Kindle Paperwhite", was: "$149", now: "$119", save: "20% off" },
    ],
  },
  {
    icon: "🔄",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10 border-blue-500/20",
    title: "2 subscriptions found",
    items: [
      { service: "Spotify Premium", cost: "$10.99/mo", status: "Active" },
      { service: "Adobe Creative", cost: "$54.99/mo", status: "Renewing in 5 days" },
    ],
  },
  {
    icon: "⚡",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10 border-amber-500/20",
    title: "1 action suggested",
    items: [
      { action: "Sony headphones at lowest price in 90 days", priority: "Deal expires in 2 days" },
    ],
  },
];

const researchInsights = [
  {
    icon: "📰",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10 border-purple-500/20",
    title: "12 articles curated for you",
    items: [
      { source: "TechCrunch", topic: "AI industry updates", count: "4 articles" },
      { source: "WSJ", topic: "Market analysis", count: "3 articles" },
      { source: "The Verge", topic: "Product launches", count: "5 articles" },
    ],
  },
  {
    icon: "🔍",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10 border-blue-500/20",
    title: "3 trending topics",
    items: [
      { topic: "OpenAI GPT-5 announcement", relevance: "Matches your AI interest" },
      { topic: "Fed rate decision", relevance: "Mentioned in 4 of your sources" },
      { topic: "New MacBook Pro leak", relevance: "You viewed similar articles" },
    ],
  },
  {
    icon: "⚡",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10 border-amber-500/20",
    title: "1 action suggested",
    items: [
      { action: "Create a morning news digest", priority: "Based on your top 5 sources" },
    ],
  },
];

export default function FirstValue({ focus, onContinue }: FirstValueProps) {
  const insights = focus === "shopping" ? shoppingInsights : focus === "research" ? researchInsights : emailInsights;

  return (
    <motion.div
      className="flex flex-col items-center min-h-screen px-6 py-10 bg-gradient-radial"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.4 }}
    >
      {/* Claw happy */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
      >
        <ClawCharacter size="sm" mood="happy" />
      </motion.div>

      <motion.h2
        className="text-2xl font-bold mt-4 mb-1 bg-gradient-to-r from-primary to-emerald-300 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Here&apos;s what I found!
      </motion.h2>

      <motion.p
        className="text-sm text-muted mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Your first daily brief — generated in seconds
      </motion.p>

      {/* Insight cards */}
      <div className="w-full max-w-sm space-y-3">
        {insights.map((section, i) => (
          <motion.div
            key={i}
            className={`rounded-2xl border p-4 ${section.bgColor}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.2, duration: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{section.icon}</span>
              <h3 className={`font-semibold text-sm ${section.color}`}>{section.title}</h3>
            </div>

            <div className="space-y-2">
              {section.items.map((item, j) => (
                <div
                  key={j}
                  className="flex items-start gap-2 text-sm bg-background/30 rounded-lg p-2.5"
                >
                  {"from" in item ? (
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{item.from}</span>
                        {item.urgent && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium">
                            Urgent
                          </span>
                        )}
                      </div>
                      <p className="text-muted text-xs mt-0.5">{item.subject}</p>
                    </div>
                  ) : "time" in item ? (
                    <div className="flex-1 flex items-center gap-3">
                      <span className="text-xs font-mono text-muted w-16">{item.time}</span>
                      <div>
                        <span className="text-foreground">{item.event}</span>
                        <span className="text-muted text-xs ml-2">({item.duration})</span>
                      </div>
                    </div>
                  ) : "was" in item ? (
                    <div className="flex-1">
                      <span className="text-foreground">{item.item}</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-muted line-through text-xs">{item.was}</span>
                        <span className="text-emerald-400 font-semibold text-xs">{item.now}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">{item.save}</span>
                      </div>
                    </div>
                  ) : "service" in item ? (
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <span className="text-foreground">{item.service}</span>
                        <span className="text-muted text-xs ml-2">{item.cost}</span>
                      </div>
                      <span className="text-xs text-muted">{item.status}</span>
                    </div>
                  ) : "source" in item ? (
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <span className="text-foreground font-medium">{item.source}</span>
                        <span className="text-muted text-xs ml-2">{item.topic}</span>
                      </div>
                      <span className="text-xs text-muted">{item.count}</span>
                    </div>
                  ) : "topic" in item ? (
                    <div className="flex-1">
                      <span className="text-foreground">{item.topic}</span>
                      <p className="text-muted text-xs mt-0.5">{item.relevance}</p>
                    </div>
                  ) : (
                    <div className="flex-1">
                      <span className="text-foreground font-medium">{item.action}</span>
                      <p className="text-amber-400/80 text-xs mt-0.5">{item.priority}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Daily promise */}
      <motion.div
        className="mt-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <p className="text-sm text-muted mb-4">
          I&apos;ll send you a brief like this <span className="text-primary font-medium">every morning</span>.
        </p>
        <motion.button
          className="px-8 py-3.5 rounded-2xl bg-primary text-background font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 cursor-pointer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onContinue}
        >
          🎓 Teach me more
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
