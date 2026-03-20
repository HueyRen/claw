# Raise Your Claw — NeoClaw Design Challenge

## Challenge
"How does a regular user give context to their NeoClaw?"

## Reframe
"How does every interaction deliver value while naturally expanding the Claw's context?"

## Deliverables
- **Functional Prototype**: Next.js app deployed to Vercel
- **Demo Video**: 3-5 min walkthrough (Loom)
- **Concept Slides**: Google Slides / PDF
- **Figma**: Concept screens (evolution, progression, suggest mode)

## Design Framework
1. **Trust Ladder**: Observe → Suggest → Act (earned autonomy)
2. **Action Wedge**: First skill = Daily Digest (repetitive, delegatable, verifiable)
3. **Train, Don't Configure**: Every interaction = value + context expansion

## Prototype
```bash
cd prototype
npm install
npm run dev
# → http://localhost:3000
```

## Project Structure
```
├── concept-framework.md      # Design framework & principles
├── user-journey.md           # Full user journey (Day 0 → Day 7+)
├── video-script.md           # Demo video script
├── slides-outline.md         # Concept slides structure
├── research/                 # Background research
│   ├── openclaw-research.md
│   ├── competitor-analysis.md
│   ├── user-persona.md
│   └── tech-stack.md
└── prototype/                # Next.js functional prototype
    └── src/
        ├── app/page.tsx      # Main flow state machine
        └── components/
            ├── ClawCharacter.tsx
            └── screens/      # 7 screens total
```

## By
Hengyi Ren · March 2026
