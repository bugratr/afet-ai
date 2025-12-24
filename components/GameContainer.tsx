"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useGameStore } from "@/lib/store";
import { stagesConfig, TOTAL_STAGES } from "@/lib/stages-config";
import { StageContainer } from "./StageContainer";
import { ProgressBar, ScoreDisplay } from "./ui";
import { useSoundEffects } from "@/lib/sounds";

export function GameContainer() {
  const router = useRouter();
  const {
    currentStage,
    totalScore,
    playerName,
    isPlaying,
    nextStage,
    recordStageResult,
    endGame,
  } = useGameStore();

  const { playCorrect, playWrong, playComplete, playFinish } = useSoundEffects();
  const [showStageIntro, setShowStageIntro] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  const currentConfig = stagesConfig.find((s) => s.id === currentStage);

  useEffect(() => {
    if (!isPlaying) {
      router.push("/");
    }
  }, [isPlaying, router]);

  useEffect(() => {
    setShowStageIntro(true);
    const timer = setTimeout(() => setShowStageIntro(false), 2000);
    return () => clearTimeout(timer);
  }, [currentStage]);

  const handlePlaySound = useCallback(
    (sound: "correct" | "wrong" | "complete") => {
      switch (sound) {
        case "correct":
          playCorrect();
          break;
        case "wrong":
          playWrong();
          break;
        case "complete":
          playComplete();
          break;
      }
    },
    [playCorrect, playWrong, playComplete]
  );

  const handleStageComplete = useCallback(
    (result: {
      score: number;
      timeSpent: number;
      correctCount: number;
      wrongCount: number;
    }) => {
      recordStageResult({
        stageId: currentStage,
        ...result,
        completed: true,
      });

      if (currentStage >= TOTAL_STAGES) {
        playFinish();
        setIsFinished(true);
        setTimeout(() => {
          endGame();
          router.push("/leaderboard");
        }, 3000);
      } else {
        nextStage();
      }
    },
    [currentStage, recordStageResult, nextStage, endGame, router, playFinish]
  );

  if (!currentConfig || !isPlaying) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Top Bar */}
      <div className="p-3 bg-black/30 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="hidden md:block">
              <p className="text-xs text-gray-400">T.C. Cumhurbaşkanlığı İletişim Başkanlığı</p>
              <p className="text-xs text-red-500 font-semibold">Afet Çalıştayı 2026</p>
            </div>
            <div className="ml-4 pl-4 border-l border-white/20">
              <span className="text-white font-medium">👤 {playerName}</span>
            </div>
          </div>
          <ProgressBar currentStage={currentStage} />
          <ScoreDisplay score={totalScore} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 relative">
        <div className="max-w-6xl mx-auto h-full">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl h-full relative overflow-hidden border border-white/10">
            <StageContainer
              key={currentStage}
              config={currentConfig}
              onComplete={handleStageComplete}
              onPlaySound={handlePlaySound}
            />
          </div>
        </div>
      </div>

      {/* Stage Intro Overlay */}
      <AnimatePresence>
        {showStageIntro && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-center"
            >
              <motion.span
                className="text-8xl block mb-4"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ repeat: 2, duration: 0.3 }}
              >
                {currentConfig.disasterType === "earthquake" && "🏚️"}
                {currentConfig.disasterType === "fire" && "🔥"}
                {currentConfig.disasterType === "flood" && "🌊"}
                {currentConfig.disasterType === "landslide" && "⛰️"}
              </motion.span>
              <h2 className="text-4xl font-bold text-white mb-2">
                Aşama {currentStage}
              </h2>
              <h3 className="text-2xl text-white/80">{currentConfig.title}</h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Finish Overlay */}
      <AnimatePresence>
        {isFinished && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-center"
            >
              <div className="mb-6">
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  width={100}
                  height={100}
                  className="rounded-full mx-auto mb-4"
                />
              </div>
              <motion.span
                className="text-9xl block mb-6"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                🏆
              </motion.span>
              <h2 className="text-5xl font-bold text-white mb-4">
                Tebrikler!
              </h2>
              <p className="text-2xl text-white/80 mb-2">
                Tüm aşamaları tamamladınız!
              </p>
              <p className="text-4xl font-bold text-red-500">
                Toplam Puan: {totalScore}
              </p>
              <p className="text-gray-400 mt-4">
                Liderlik tablosuna yönlendiriliyorsunuz...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
