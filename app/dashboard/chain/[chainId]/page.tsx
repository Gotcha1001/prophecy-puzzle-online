"use client";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  type ChainCategory,
  chainMeta,
  chainOrder,
  getChainPuzzles,
} from "@/lib/puzzles";
import { CrystalBall } from "@/app/components/CrystalBall";

import { RotateCcw } from "lucide-react";
import { PuzzleAttempt } from "@/app/components/PuzzleAttempt";

export default function ChainPuzzlePage() {
  const params = useParams<{ chainId: string }>();
  const router = useRouter();
  const chain = params.chainId as ChainCategory;
  const isValidChain = chainOrder.includes(chain);

  const progress = useQuery(api.puzzles.getProgress);
  const entry = progress?.find((p) => p.chain === chain);
  const chainPuzzles = isValidChain ? getChainPuzzles(chain) : [];
  const currentOrder = entry?.currentOrder ?? 1;
  const puzzle = chainPuzzles.find((p) => p.order === currentOrder);
  const meta = isValidChain ? chainMeta[chain] : null;

  if (!isValidChain || !meta) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <p className="text-purple-300 font-serif">
          Unknown path. Return to the Sanctuary.
        </p>
      </div>
    );
  }

  // Chain fully solved — no more puzzles at this order.
  if (entry && !puzzle) {
    return (
      <div className="min-h-screen p-6 md:p-10 flex flex-col items-center justify-center text-center">
        <CrystalBall size="lg" glowing />
        <h1 className="font-serif text-3xl text-white glow-text mt-8 mb-2">
          {meta.label} — Complete
        </h1>
        <p className="text-purple-300/70 font-body max-w-md mx-auto mb-8">
          Every reading on this path has been revealed. Its wisdom is preserved
          in your Ancient Scrolls.
        </p>
        <button
          onClick={() => router.push("/dashboard")}
          className="btn-mystical px-6 py-3 rounded-xl font-serif text-sm flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Return to Sanctuary
        </button>
      </div>
    );
  }

  if (!puzzle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-purple-400 font-serif text-sm">
          Consulting the archives...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-10 flex flex-col items-center">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 space-y-2"
      >
        <p
          className="font-serif text-xs tracking-[0.5em] uppercase"
          style={{ color: meta.color }}
        >
          {meta.symbol} {meta.label} {meta.symbol}
        </p>
        <h1 className="font-serif text-4xl text-white glow-text">
          {puzzle.title}
        </h1>
        <p className="text-purple-500 text-xs font-serif">
          Reading {puzzle.order} of {chainPuzzles.length}
        </p>
        <div className="mystical-divider max-w-48 mx-auto" />
      </motion.div>

      {/* key={puzzle.id} forces a clean remount per puzzle, which is what
          resets PuzzleAttempt's local answer state — no effect needed. */}
      <PuzzleAttempt
        key={puzzle.id}
        puzzle={puzzle}
        chain={chain}
        onAdvance={() => {
          /* Convex's reactive query already advances `entry.currentOrder`
             the moment a correct answer is recorded, so the next render
             naturally picks up the next puzzle (or the completion screen)
             via the `key` change above — nothing to do here but exist as
             an explicit, named user action. */
        }}
        onReturnHome={() => router.push("/dashboard")}
      />
    </div>
  );
}
