"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { useGameStore, useLeaderboardStore } from "@/lib/store";
import { Button } from "@/components/ui";
import { formatTime } from "@/lib/utils";

export default function LeaderboardPage() {
  const router = useRouter();
  const [showNameInput, setShowNameInput] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [saved, setSaved] = useState(false);

  const { totalScore, totalTime, stageResults, playerName: gameName, resetGame } = useGameStore();
  const { addEntry, getTopEntries } = useLeaderboardStore();

  const hasNewScore = totalScore > 0 && !saved;
  const topEntries = getTopEntries(10);

  useEffect(() => {
    if (hasNewScore && gameName) {
      setPlayerName(gameName);
      setShowNameInput(true);
    }
  }, [hasNewScore, gameName]);

  const handleSaveScore = () => {
    if (playerName.trim().length < 2) return;

    addEntry({
      name: playerName.trim(),
      score: totalScore,
      totalTime,
      completedStages: stageResults.length,
    });

    setSaved(true);
    setShowNameInput(false);
    resetGame();
  };

  const handlePlayAgain = () => {
    resetGame();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="p-4 bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="T.C. Cumhurbaşkanlığı İletişim Başkanlığı"
              width={50}
              height={50}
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
          className="w-full max-w-2xl"
        >
          {/* Title */}
          <div className="text-center mb-8">
            <span className="text-6xl block mb-4">🏆</span>
            <h1 className="text-4xl font-bold text-white mb-2">Liderlik Tablosu</h1>
            <p className="text-gray-400">Afet Çalıştayı 2026 - En Yüksek Skorlar</p>
          </div>

          {/* New Score Section */}
          {hasNewScore && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-8 p-6 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl border border-red-500/30"
            >
              <h2 className="text-xl font-bold text-white mb-4 text-center">
                🎉 Simülasyonu Tamamladınız!
              </h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400">
                    {totalScore.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">Toplam Puan</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">
                    {formatTime(totalTime)}
                  </div>
                  <div className="text-sm text-gray-400">Toplam Süre</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">
                    {stageResults.length}/10
                  </div>
                  <div className="text-sm text-gray-400">Tamamlanan</div>
                </div>
              </div>

              {showNameInput ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Adınızı girin..."
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSaveScore()}
                    maxLength={30}
                    className="w-full px-4 py-3 text-center bg-white/10 border-2 border-red-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                    autoFocus
                  />
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={handleSaveScore}
                      disabled={playerName.trim().length < 2}
                      className="bg-gradient-to-r from-red-600 to-red-700"
                    >
                      💾 Skoru Kaydet
                    </Button>
                    <Button variant="ghost" onClick={() => { setSaved(true); setShowNameInput(false); resetGame(); }}>
                      Kaydetme
                    </Button>
                  </div>
                </div>
              ) : null}
            </motion.div>
          )}

          {/* Saved Message */}
          {saved && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-xl text-center"
            >
              <span className="text-green-400">✅ Skorunuz kaydedildi!</span>
            </motion.div>
          )}

          {/* Leaderboard Table */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
            <div className="p-4 bg-red-500/10 border-b border-white/10">
              <div className="grid grid-cols-12 text-sm font-medium text-gray-400">
                <div className="col-span-1">#</div>
                <div className="col-span-5">İsim</div>
                <div className="col-span-3 text-right">Puan</div>
                <div className="col-span-3 text-right">Süre</div>
              </div>
            </div>

            <div className="divide-y divide-white/5">
              {topEntries.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <span className="text-4xl block mb-2">📊</span>
                  Henüz skor yok. İlk siz olun!
                </div>
              ) : (
                topEntries.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-4 grid grid-cols-12 items-center ${
                      index < 3 ? "bg-gradient-to-r from-yellow-500/10 to-transparent" : ""
                    }`}
                  >
                    <div className="col-span-1 text-2xl">
                      {index === 0 && "🥇"}
                      {index === 1 && "🥈"}
                      {index === 2 && "🥉"}
                      {index > 2 && (
                        <span className="text-gray-500 text-lg">{index + 1}</span>
                      )}
                    </div>
                    <div className="col-span-5 text-white font-medium truncate">
                      {entry.name}
                    </div>
                    <div className="col-span-3 text-right text-red-400 font-bold">
                      {entry.score.toLocaleString()}
                    </div>
                    <div className="col-span-3 text-right text-gray-400">
                      {formatTime(entry.totalTime)}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-center gap-4">
            <Button
              size="lg"
              onClick={handlePlayAgain}
              className="bg-gradient-to-r from-red-600 to-red-700"
            >
              🎮 Tekrar Oyna
            </Button>
            <Button size="lg" variant="ghost" onClick={() => router.push("/")}>
              🏠 Ana Sayfa
            </Button>
          </div>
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
