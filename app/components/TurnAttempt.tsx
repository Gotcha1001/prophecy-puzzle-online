// app/components/TurnAttempt.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RevealText } from "./RevealText";
import { PuzzleOptions } from "./PuzzleOptions";
import type { Puzzle } from "@/lib/puzzles";

interface TurnAttemptProps {
  puzzle: Puzzle;
  isMyTurn: boolean;
  onSubmit: (choiceId: string) => Promise<{ correct: boolean }>;
}

// Mount a fresh instance per `key={`${currentOrder}-${currentTurnIndex}`}`
// from the parent — that remount is what resets local answer state between
// turns, so no effect-driven reset is needed here at all.
export function TurnAttempt({ puzzle, isMyTurn, onSubmit }: TurnAttemptProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSelect(choiceId: string) {
    if (!isMyTurn || submitting || selectedId) return;
    setSelectedId(choiceId);
    setSubmitting(true);
    try {
      const res = await onSubmit(choiceId);
      setResult(res.correct ? "correct" : "incorrect");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mystical-card rounded-2xl p-6 mb-6">
      <h2 className="font-serif text-xl text-purple-100 mb-3">
        {puzzle.title}
      </h2>
      <RevealText
        text={puzzle.mysticalIntro}
        className="text-purple-300 font-body text-sm leading-relaxed block mb-4"
      />
      <p className="font-serif text-purple-100 text-base italic mb-6">
        &ldquo;{puzzle.riddle}&rdquo;
      </p>

      <PuzzleOptions
        options={puzzle.options}
        selectedId={selectedId}
        result={result}
        disabled={!isMyTurn || submitting || !!selectedId}
        onSelect={handleSelect}
      />

      <AnimatePresence>
        {result && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 text-sm font-body ${result === "correct" ? "text-emerald-300" : "text-red-300"}`}
          >
            {result === "correct" ? puzzle.successText : puzzle.failText}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
