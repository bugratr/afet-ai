"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { useGameStore, useLeaderboardStore } from "@/lib/store";
import { Button } from "@/components/ui";
import { TOTAL_STAGES } from "@/lib/stages-config";

export default function HomePage() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState("");
  const [showNameInput, setShowNameInput] = useState(false);
  const [mounted, setMounted] = useState(false);
  const startGame = useGameStore((state) => state.startGame);
  const topEntries = useLeaderboardStore((state) => state.getTopEntries(3));

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStart = () => {
    if (!showNameInput) {
      setShowNameInput(true);
      return;
    }

    if (playerName.trim().length < 2) {
      return;
    }

    startGame(playerName.trim());
    router.push("/game");
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    let timeout: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setShowNameInput(false);
        setPlayerName("");
      }, 60000);
    };

    resetTimer();
    window.addEventListener("touchstart", resetTimer);
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("touchstart", resetTimer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
    };
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-white text-2xl">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="p-4 bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="T.C. Cumhurbaşkanlığı İletişim Başkanlığı"
              width={60}
              height={60}
              className="rounded-full"
            />
            <div>
              <p className="text-xs text-gray-400">T.C. Cumhurbaşkanlığı</p>
              <p className="text-sm font-semibold text-white">İletişim Başkanlığı</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-red-500">AFET ÇALIŞTAYI</p>
            <p className="text-xs text-gray-400">2026</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 text-center max-w-2xl"
        >
          {/* Logo & Title */}
          <div className="mb-8">
            <div className="flex justify-center mb-6">
              <Image
                src="/images/logo.png"
                alt="Logo"
                width={120}
                height={120}
                className="rounded-full shadow-2xl"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Afet Farkındalık Simülatörü
            </h1>
            <p className="text-xl text-red-500 font-semibold">
              Afet Çalıştayı 2026
            </p>
            <p className="text-gray-400 mt-2">
              İnteraktif Tatbikat Eğitimi
            </p>
          </div>

          {/* Description */}
          <div className="mb-8 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <p className="text-gray-300 mb-4">
              Deprem, yangın, sel ve heyelan durumlarında hayatta kalma
              becerilerinizi test edin. <strong>{TOTAL_STAGES} aşamalı</strong> interaktif tatbikat
              ile kendinizi geliştirin!
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <span>🏚️</span> Deprem
              </div>
              <div className="flex items-center gap-2">
                <span>🔥</span> Yangın
              </div>
              <div className="flex items-center gap-2">
                <span>🌊</span> Sel
              </div>
              <div className="flex items-center gap-2">
                <span>⛰️</span> Heyelan
              </div>
            </div>
          </div>

          {/* Name Input */}
          {showNameInput && (
            <div className="mb-6 animate-fade-in">
              <input
                type="text"
                placeholder="Adınızı ve soyadınızı girin..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleStart()}
                maxLength={30}
                className="w-full max-w-md px-6 py-4 text-xl text-center bg-white/10 border-2 border-red-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                autoFocus
              />
              {playerName.length > 0 && playerName.length < 2 && (
                <p className="text-red-400 text-sm mt-2">
                  En az 2 karakter girin
                </p>
              )}
            </div>
          )}

          {/* Start Button */}
          <div>
            <Button
              size="xl"
              onClick={handleStart}
              disabled={showNameInput && playerName.trim().length < 2}
              className="px-12 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
            >
              {showNameInput ? "🚀 Simülasyonu Başlat" : "🎮 Başlamak İçin Tıklayın"}
            </Button>
          </div>

          {/* Leaderboard Preview */}
          {topEntries.length > 0 && (
            <div className="mt-8 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <h3 className="text-gray-400 text-sm mb-3">🏆 En İyi Skorlar</h3>
              <div className="space-y-2">
                {topEntries.map((entry, index) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-300">
                      {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"} {entry.name}
                    </span>
                    <span className="text-red-400 font-bold">
                      {entry.score.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => router.push("/leaderboard")}
                className="mt-3 text-red-400 text-sm hover:underline"
              >
                Tüm skorları gör →
              </button>
            </div>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-4 bg-white/5 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="text-xs text-gray-400">
              <p>T.C. Cumhurbaşkanlığı İletişim Başkanlığı</p>
              <p>Afet Çalıştayı 2026</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">
            iletisim.gov.tr
          </p>
        </div>
      </footer>
    </div>
  );
}
