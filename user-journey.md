# User Journey Map — "Train Your Claw"

## Persona: Sarah, 38, Marketing Manager
- Uses ChatGPT for writing help, hasn't tried AI agents
- Norton customer (trusts the brand for security)
- Overwhelmed by email, calendar, and information overload
- Wants to be more organized but doesn't want to learn new complex tools

---

## Day 0: First Open

### Trigger
Sarah opens Norton Neo browser for the first time (or sees NeoClaw prompt after browser update).

### Step 1: Meet Your Claw (30 seconds)
```
┌─────────────────────────────────────┐
│                                     │
│         🦞 (Claw character)         │
│                                     │
│   "Hi! I'm your Claw.              │
│    Teach me what matters to you,    │
│    and I'll get better every day."  │
│                                     │
│   What should I learn first?        │
│                                     │
│   ┌──────────┐ ┌──────────┐        │
│   │ 📧 Email │ │ 🛒 Shop  │        │
│   │ Calendar │ │ & Deals  │        │
│   └──────────┘ └──────────┘        │
│        ┌──────────┐                 │
│        │ 📰 News  │                 │
│        │ Research  │                 │
│        └──────────┘                 │
│                                     │
└─────────────────────────────────────┘
```

**Design Decisions:**
- NOT a customization wizard — one simple choice
- Cards show what Claw CAN do (value preview)
- Friendly language, no technical jargon
- Claw has a gentle idle animation (breathing/bobbing)

**Emotion**: Curious, low-pressure ("I can always change this later")

### Step 2: Connect Account (15 seconds)
Sarah picks "Email & Calendar"

```
┌─────────────────────────────────────┐
│                                     │
│   🦞 "Let me read your Gmail       │
│       so I can help organize        │
│       your day."                    │
│                                     │
│   ┌─────────────────────────┐      │
│   │  🔗 Connect Gmail       │      │
│   │     One click. Read-only.│      │
│   └─────────────────────────┘      │
│                                     │
│   🔒 I can only read, never send.  │
│      You're always in control.      │
│                                     │
│         [ Skip for now ]            │
│                                     │
└─────────────────────────────────────┘
```

**Design Decisions:**
- ONE button, not a list of accounts
- Trust signal: "Read-only. You're always in control."
- Skip option exists (no dead ends)
- OAuth popup is simulated in prototype

**Emotion**: Trust moment — minimal, clear, safe

### Step 3: Learning Animation (10 seconds)
```
┌─────────────────────────────────────┐
│                                     │
│         🦞 (scanning animation)     │
│                                     │
│   "Learning about your world..."    │
│                                     │
│   ████████████░░░░░░░░ 62%         │
│                                     │
│   ✓ Found your inbox                │
│   ✓ Reading today's calendar        │
│   ⋯ Analyzing patterns...          │
│                                     │
└─────────────────────────────────────┘
```

**Design Decisions:**
- Loading with progress = reduces anxiety
- Shows what Claw is actually doing (transparency)
- Each line appears sequentially (sense of real work)

**Emotion**: Anticipation, slight delight ("it's actually doing something")

### Step 4: First Value Moment ⭐ (Key Screen)
```
┌─────────────────────────────────────┐
│                                     │
│   🦞 "Here's what I found!"        │
│                                     │
│   ┌─────────────────────────┐      │
│   │ 📧 3 emails need reply   │      │
│   │    from: Boss, Client,   │      │
│   │    HR (benefits deadline)│      │
│   └─────────────────────────┘      │
│                                     │
│   ┌─────────────────────────┐      │
│   │ 📅 2 meetings today      │      │
│   │    10am: Team standup    │      │
│   │    2pm: Client review    │      │
│   └─────────────────────────┘      │
│                                     │
│   ┌─────────────────────────┐      │
│   │ ⚡ 1 action suggested    │      │
│   │    HR benefits deadline  │      │
│   │    is tomorrow!          │      │
│   └─────────────────────────┘      │
│                                     │
│   "I'll send you a brief like       │
│    this every morning."             │
│                                     │
│   [ 🎓 Teach me more ]             │
│                                     │
└─────────────────────────────────────┘
```

**Design Decisions:**
- Cards appear with staggered animation (one by one)
- Real-looking data (not lorem ipsum)
- Urgent item highlighted (HR deadline)
- Promise of daily value: "I'll send you this every morning"
- CTA leads to next training mission

**Emotion**: "Wow, this is actually useful" — the aha moment

### Step 5: First Training Mission
```
┌─────────────────────────────────────┐
│                                     │
│   TRAINING MISSION                  │
│                                     │
│   🦞 "I noticed you subscribe to   │
│       5 newsletters. Want me to     │
│       summarize them in your        │
│       morning brief?"               │
│                                     │
│   ┌──────────┐  ┌──────────┐       │
│   │ ✅ Yes!  │  │ Not now  │       │
│   └──────────┘  └──────────┘       │
│                                     │
│   ┌─────────────────────────┐      │
│   │ ████░░░░░░░░ LVL 1      │      │
│   │ 150 / 500 XP            │      │
│   └─────────────────────────┘      │
│                                     │
└─────────────────────────────────────┘

         ↓ (if Yes)

┌─────────────────────────────────────┐
│                                     │
│   🦞 ✨ (celebration animation)     │
│                                     │
│   "New skill learned!               │
│    Newsletter Summarizer"           │
│                                     │
│   +100 XP                           │
│   ████████░░░░░ LVL 1 → 250/500   │
│                                     │
│   Your Claw can now:               │
│   ✓ Read your email                 │
│   ✓ Organize your calendar          │
│   ✓ Summarize newsletters  ← NEW   │
│                                     │
│   [ Continue training ]             │
│   [ I'm done for now ]             │
│                                     │
└─────────────────────────────────────┘
```

**Design Decisions:**
- Claw OBSERVES a pattern, SUGGESTS a skill — not user configuring
- Binary choice (yes/no), not a form
- Immediate reward (XP, celebration animation)
- Skills list shows growing capability
- "Not now" is always available — no pressure

**Emotion**: Delight, sense of progress, "this thing is learning"

---

## Day 1-3: Building the Habit

### Daily Digest (Morning — Push Notification or New Tab)
```
┌─────────────────────────────────────┐
│  Good morning, Sarah          🦞    │
│  Wednesday, March 19                │
│                                     │
│  YOUR DAILY BRIEF                   │
│  ──────────────────                 │
│                                     │
│  📧 Email Summary                   │
│  ├ 3 need reply (1 urgent)         │
│  ├ 12 newsletters → summarized     │
│  └ 5 promotions → archived         │
│                                     │
│  📅 Today's Schedule                │
│  ├ 10:00 Team Standup (30m)        │
│  ├ 12:30 Lunch with Alex           │
│  └ 3:00 Q2 Planning (1h)          │
│                                     │
│  ⚡ Suggested Actions               │
│  ├ Reply to client re: proposal    │
│  │  [ See draft ] [ Dismiss ]      │
│  └ Book dentist (mentioned 3x)     │
│    [ Remind tomorrow ]             │
│                                     │
│  ──────────────────                 │
│  🦞 "I've been learning while      │
│      you slept. 3 new patterns     │
│      detected."                     │
│  [ See what I learned ]            │
│                                     │
│  ████████████░░ LVL 2 · 420/500 XP│
└─────────────────────────────────────┘
```

**Design Decisions:**
- Browser new tab page = zero-friction daily touchpoint
- Email summary proves value of connected account
- Suggested actions = stepping toward SUGGEST mode on Trust Ladder
- "See draft" = Claw prepared something, user still approves
- Level/XP shown subtly (not dominating the screen)
- Claw personality: "I've been learning while you slept"

### Training Prompts (Day 1-3 pattern)
Claw proactively suggests new skills based on observed behavior:

- Day 1: "You visited 3 shopping sites. Want me to track prices for you?"
- Day 2: "You have a recurring Monday meeting. Want me to prep a summary of last week's action items?"
- Day 3: "You read news from 4 sources. Want me to create a custom news digest?"

Each suggestion:
1. Based on OBSERVED behavior (not random)
2. Explained in one sentence
3. Yes/No response
4. Immediate XP + capability unlock

---

## Day 7+: Trust Deepens

### Suggest Mode Unlocked
After consistent accurate observations, Claw earns SUGGEST privileges:

```
┌─────────────────────────────────────┐
│  🦞 SUGGEST MODE UNLOCKED          │
│                                     │
│  "You've trained me well enough     │
│   that I can now prepare actions    │
│   for you to review."              │
│                                     │
│  What this means:                   │
│  Before: I told you what I found    │
│  Now: I prepare actions for you     │
│        to approve or edit           │
│                                     │
│  Example:                           │
│  ┌──────────────────────────┐      │
│  │ 📧 Draft reply to John:  │      │
│  │ "Thanks for the proposal. │      │
│  │  I'll review by Friday." │      │
│  │                           │      │
│  │ [Send] [Edit] [Dismiss]  │      │
│  └──────────────────────────┘      │
│                                     │
│  You always have final say. 🔒     │
│                                     │
│  [ Got it ]                         │
└─────────────────────────────────────┘
```

---

## Emotional Arc

```
Day 0          Day 1-3          Day 7+
Curious   →   Delighted    →   Trusting
"Huh, neat"   "This saves me   "I rely on this
               time every day"   every morning"

Value:         Value:           Value:
See potential  Daily brief      Auto-drafts
               saves 10 min     save 30 min/day
```

---

## Metrics to Track

| Metric | Target | Why |
|--------|--------|-----|
| Time to First Value | < 60 seconds | Users should see value before they can doubt |
| Onboarding Completion | > 80% | Simple flow = high completion |
| Day 1 Return | > 60% | Daily digest drives return |
| Day 7 Retention | > 40% | Habit formed around daily brief |
| Training Missions Completed (Week 1) | 3+ | Each mission = more context = better Claw |
| Accounts Connected (Day 30) | 2+ | More accounts = more comprehensive brief |
| Trust Ladder Progression | 70% reach Suggest by Day 14 | Progressive trust = deeper engagement |
