"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Trophy } from "lucide-react";
import { useFarewellStore, VoteCategory } from "@/store/useStore";
import dynamic from "next/dynamic";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function VotingCard({ category }: { category: VoteCategory }) {
  const { castVote, votedCategories } = useFarewellStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 800, height: 600 });
  const hasVoted = votedCategories.includes(category.id);
  const totalVotes = category.candidates.reduce((a, b) => a + b.votes, 0);
  const winner = [...category.candidates].sort((a, b) => b.votes - a.votes)[0];

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const handleVote = (candidateId: string) => {
    if (hasVoted) return;
    castVote(category.id, candidateId);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  return (
    <>
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          colors={["#8b5cf6", "#ec4899", "#06b6d4", "#f59e0b"]}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`glass border rounded-2xl p-6 ${
          hasVoted ? "border-purple-500/40 selected-vote" : "border-white/10"
        }`}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{category.emoji}</span>
            <h3 className="font-heading font-bold text-white text-lg">{category.title}</h3>
          </div>
          {hasVoted && (
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
              <Check size={14} />
              Voted
            </div>
          )}
        </div>

        <div className="space-y-3">
          {category.candidates.map((candidate) => {
            const pct = totalVotes > 0 ? Math.round((candidate.votes / totalVotes) * 100) : 0;
            const isWinner = hasVoted && candidate.id === winner.id;

            return (
              <motion.div
                key={candidate.id}
                whileHover={!hasVoted ? { scale: 1.02 } : {}}
                onClick={() => handleVote(candidate.id)}
                className={`relative rounded-xl p-3 cursor-pointer transition-all duration-200 overflow-hidden ${
                  hasVoted
                    ? "cursor-default"
                    : "hover:bg-white/10 active:scale-98"
                } ${isWinner ? "border border-yellow-500/50" : "border border-transparent"}`}
              >
                {/* Progress bar background */}
                {hasVoted && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`absolute inset-y-0 left-0 ${
                      isWinner ? "bg-yellow-500/20" : "bg-purple-500/10"
                    } rounded-xl`}
                  />
                )}

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isWinner && <Trophy size={14} className="text-yellow-400" />}
                    <div>
                      <p className="text-sm font-medium text-white">{candidate.name}</p>
                      <p className="text-xs text-white/40">{candidate.branch}</p>
                    </div>
                  </div>
                  {hasVoted && (
                    <div className="text-right">
                      <span className="text-sm font-bold gradient-text">{pct}%</span>
                    </div>
                  )}
                  {!hasVoted && (
                    <div className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-purple-400 opacity-0" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {!hasVoted && (
          <p className="text-xs text-white/30 text-center mt-4">Click a candidate to cast your vote</p>
        )}
      </motion.div>
    </>
  );
}
