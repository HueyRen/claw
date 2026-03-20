"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Splash from "../components/screens/Splash";
import MeetClaw from "../components/screens/MeetClaw";
import ConnectAccount from "../components/screens/ConnectAccount";
import Learning from "../components/screens/Learning";
import FirstValue from "../components/screens/FirstValue";
import TrainingMission from "../components/screens/TrainingMission";
import DailyDigest from "../components/screens/DailyDigest";

type Screen = "splash" | "meet" | "connect" | "learning" | "value" | "training" | "digest";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [focus, setFocus] = useState("email");

  const handleStart = () => setScreen("meet");

  const handleChoose = (f: string) => {
    setFocus(f);
    setScreen("connect");
  };

  const handleConnect = () => setScreen("learning");
  const handleSkip = () => setScreen("value");
  const handleLearningComplete = useCallback(() => setScreen("value"), []);
  const handleContinue = () => setScreen("training");
  const handleTrainingComplete = () => setScreen("digest");

  const handleRestart = () => {
    setScreen("splash");
    setFocus("email");
  };

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {screen === "splash" && (
          <Splash key="splash" onStart={handleStart} />
        )}
        {screen === "meet" && (
          <MeetClaw key="meet" onChoose={handleChoose} />
        )}
        {screen === "connect" && (
          <ConnectAccount
            key="connect"
            focus={focus}
            onConnect={handleConnect}
            onSkip={handleSkip}
          />
        )}
        {screen === "learning" && (
          <Learning
            key="learning"
            focus={focus}
            onComplete={handleLearningComplete}
          />
        )}
        {screen === "value" && (
          <FirstValue
            key="value"
            focus={focus}
            onContinue={handleContinue}
          />
        )}
        {screen === "training" && (
          <TrainingMission
            key="training"
            focus={focus}
            onComplete={handleTrainingComplete}
          />
        )}
        {screen === "digest" && (
          <DailyDigest key="digest" onRestart={handleRestart} />
        )}
      </AnimatePresence>
    </main>
  );
}
