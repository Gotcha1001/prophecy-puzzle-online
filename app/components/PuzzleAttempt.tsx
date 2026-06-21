// app/components/PuzzleAttempt.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "convex/react";
import { RotateCcw, Sparkles } from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { ChainCategory, Puzzle } from "@/lib/puzzles";
import { CrystalBall } from "./CrystalBall";
import { RevealText } from "./RevealText";
import { PuzzleOptions } from "./PuzzleOptions";

type AnswerState =
  | { status: "idle" }
  | {
      status: "correct";
      successText: string;
      omen: string;
      chainComplete: boolean;
    }
  | { status: "incorrect"; failText: string };

interface PuzzleAttemptProps {
  puzzle: Puzzle;
  chain: ChainCategory;
  onAdvance: () => void; // called when the seeker chooses to move on after a correct answer
  onReturnHome: () => void;
}

// Mount a fresh instance of this component per `key={puzzle.id}` from the
// parent — that remount is what resets `selectedId`/`answer` between
// puzzles, so no effect-driven reset is needed here at all.
export function PuzzleAttempt({
  puzzle,
  chain,
  onAdvance,
  onReturnHome,
}: PuzzleAttemptProps) {
  const submitAnswer = useMutation(api.puzzles.submitAnswer);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [answer, setAnswer] = useState<AnswerState>({ status: "idle" });
  const [submitting, setSubmitting] = useState(false);

  const handleSelect = async (optionId: string) => {
    if (submitting || answer.status === "correct") return;
    setSelectedId(optionId);
    setSubmitting(true);
    try {
      const result = await submitAnswer({ chain, selectedOptionId: optionId });
      if (result.correct) {
        setAnswer({
          status: "correct",
          successText: result.successText!,
          omen: result.omen!,
          chainComplete: !!result.chainComplete,
        });
      } else {
        setAnswer({ status: "incorrect", failText: result.failText! });
      }
    } catch (e) {
      console.error("Failed to submit answer", e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAgain = () => {
    setSelectedId(null);
    setAnswer({ status: "idle" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl space-y-6"
    >
      <div className="flex justify-center">
        <CrystalBall size="md" glowing={answer.status === "correct"} />
      </div>

      <div className="mystical-card rounded-2xl p-8 space-y-6">
        <p className="text-purple-300/70 font-body text-sm italic text-center">
          {puzzle.mysticalIntro}
        </p>

        <div className="bg-purple-950/40 rounded-xl p-6 border border-purple-800/20">
          <p className="font-body text-purple-100 leading-8 text-base text-center">
            <RevealText text={puzzle.riddle} speed={16} />
          </p>
        </div>

        <PuzzleOptions
          options={puzzle.options}
          selectedId={selectedId}
          result={
            answer.status === "correct"
              ? "correct"
              : answer.status === "incorrect"
                ? "incorrect"
                : null
          }
          disabled={submitting || answer.status === "correct"}
          onSelect={handleSelect}
        />

        <AnimatePresence mode="wait">
          {answer.status === "incorrect" && (
            <motion.div
              key="incorrect"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="bg-red-950/20 rounded-xl p-4 border border-red-900/30">
                <p className="text-red-200/80 font-body text-sm italic">
                  {answer.failText}
                </p>
              </div>
              <button
                onClick={handleTryAgain}
                className="w-full btn-mystical px-5 py-3 rounded-xl font-serif text-sm"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {answer.status === "correct" && (
            <motion.div
              key="correct"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="bg-fuchsia-950/30 rounded-xl p-6 border border-fuchsia-900/20">
                <p className="font-body text-purple-100 leading-8 text-base">
                  {answer.successText}
                </p>
              </div>

              <div className="bg-purple-900/30 rounded-xl p-4 border border-purple-800/20">
                <p className="text-xs text-fuchsia-400 font-serif tracking-widest uppercase mb-2">
                  ✦ Omen to Watch
                </p>
                <p className="text-purple-200/80 font-body text-sm italic">
                  {answer.omen}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={onAdvance}
                  className="btn-mystical flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-serif text-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  {answer.chainComplete ? "View Completion" : "Next Reading"}
                </button>
                <button
                  onClick={onReturnHome}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-serif text-sm text-purple-300 border border-purple-700/50 hover:border-fuchsia-500/50 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  Return to Sanctuary
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
