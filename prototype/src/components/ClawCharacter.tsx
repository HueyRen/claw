"use client";

import { motion } from "framer-motion";

interface ClawCharacterProps {
  size?: "sm" | "md" | "lg";
  mood?: "neutral" | "happy" | "thinking" | "celebrating";
  level?: number;
}

export default function ClawCharacter({
  size = "md",
  mood = "neutral",
  level = 1,
}: ClawCharacterProps) {
  const sizeMap = { sm: 64, md: 120, lg: 180 };
  const s = sizeMap[size];

  const moodColors = {
    neutral: "#10b981",
    happy: "#22c55e",
    thinking: "#6366f1",
    celebrating: "#f59e0b",
  };

  const color = moodColors[mood];

  return (
    <motion.div
      className="float-animation relative"
      animate={
        mood === "celebrating"
          ? { scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }
          : {}
      }
      transition={
        mood === "celebrating"
          ? { duration: 0.6, repeat: 2 }
          : {}
      }
    >
      <svg
        width={s}
        height={s}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="claw-glow"
      >
        {/* Body - rounded shell */}
        <ellipse cx="60" cy="65" rx="35" ry="30" fill={color} opacity="0.9" />
        <ellipse cx="60" cy="65" rx="35" ry="30" fill="url(#bodyGrad)" />

        {/* Shell pattern */}
        <path
          d="M35 55 Q60 45 85 55"
          stroke="white"
          strokeWidth="1.5"
          opacity="0.2"
          fill="none"
        />
        <path
          d="M38 65 Q60 55 82 65"
          stroke="white"
          strokeWidth="1"
          opacity="0.15"
          fill="none"
        />

        {/* Left claw */}
        <motion.g
          animate={mood === "happy" ? { rotate: [0, -15, 0] } : {}}
          transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1 }}
          style={{ transformOrigin: "30px 60px" }}
        >
          <path
            d="M25 58 L8 42 L15 38 L22 50 L18 36 L25 34 L25 52"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Right claw */}
        <motion.g
          animate={mood === "happy" ? { rotate: [0, 15, 0] } : {}}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 1,
            delay: 0.2,
          }}
          style={{ transformOrigin: "90px 60px" }}
        >
          <path
            d="M95 58 L112 42 L105 38 L98 50 L102 36 L95 34 L95 52"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Eyes */}
        <motion.g
          animate={
            mood === "thinking"
              ? { y: [-1, 1, -1] }
              : mood === "celebrating"
                ? { scaleY: [1, 0.3, 1] }
                : {}
          }
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Left eye */}
          <circle cx="48" cy="58" r="6" fill="white" />
          <motion.circle
            cx="49"
            cy="58"
            r="3.5"
            fill="#0f172a"
            animate={
              mood === "thinking"
                ? { cx: [49, 51, 49] }
                : {}
            }
            transition={{ duration: 2, repeat: Infinity }}
          />
          <circle cx="50" cy="56" r="1.5" fill="white" />

          {/* Right eye */}
          <circle cx="72" cy="58" r="6" fill="white" />
          <motion.circle
            cx="73"
            cy="58"
            r="3.5"
            fill="#0f172a"
            animate={
              mood === "thinking"
                ? { cx: [73, 75, 73] }
                : {}
            }
            transition={{ duration: 2, repeat: Infinity }}
          />
          <circle cx="74" cy="56" r="1.5" fill="white" />
        </motion.g>

        {/* Smile */}
        {mood === "happy" || mood === "celebrating" ? (
          <path
            d="M50 70 Q60 78 70 70"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M52 70 Q60 74 68 70"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Legs */}
        <line x1="40" y1="90" x2="35" y2="100" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <line x1="50" y1="92" x2="48" y2="102" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <line x1="70" y1="92" x2="72" y2="102" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <line x1="80" y1="90" x2="85" y2="100" stroke={color} strokeWidth="3" strokeLinecap="round" />

        {/* Level badge */}
        {level > 1 && (
          <g>
            <circle cx="88" cy="42" r="10" fill="#f59e0b" />
            <text
              x="88"
              y="46"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11"
              fontWeight="bold"
            >
              {level}
            </text>
          </g>
        )}

        {/* Eye stalks */}
        <line x1="48" y1="48" x2="46" y2="38" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <circle cx="46" cy="36" r="4" fill={color} />
        <line x1="72" y1="48" x2="74" y2="38" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <circle cx="74" cy="36" r="4" fill={color} />

        <defs>
          <radialGradient id="bodyGrad" cx="0.4" cy="0.3" r="0.6">
            <stop offset="0%" stopColor="white" stopOpacity="0.15" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Celebration particles */}
      {mood === "celebrating" && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute particle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                left: `${30 + Math.random() * 40}%`,
                top: `${20 + Math.random() * 30}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <span className="text-lg">
                {["✨", "🌟", "⭐", "💫", "🎉", "🎊"][i]}
              </span>
            </motion.div>
          ))}
        </>
      )}
    </motion.div>
  );
}
