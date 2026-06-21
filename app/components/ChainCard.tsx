// app/components/ChainCard.tsx
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ChainCategory } from "@/lib/puzzles";
import { chainMeta } from "@/lib/puzzles";
 
interface ChainCardProps {
  chain: ChainCategory;
  solvedCount: number;
  total: number;
  completed: boolean;
  delay?: number;
}
 
export function ChainCard({ chain, solvedCount, total, completed, delay = 0 }: ChainCardProps) {
  const meta = chainMeta[chain];
  const progressPct = Math.round((solvedCount / total) * 100);
  const started = solvedCount > 0;
 
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -6 }}
    >
      <Link href={`/dashboard/chain/${chain}`}>
        <div
          className="mystical-card rounded-2xl p-7 cursor-pointer border h-full transition-all duration-500"
          style={{ borderColor: `${meta.color}40` }}
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-serif"
              style={{
                background: `radial-gradient(circle, ${meta.glow} 0%, transparent 70%)`,
                boxShadow: `0 0 30px ${meta.glow}`,
                color: meta.color,
              }}
            >
              {meta.symbol}
            </div>
 
            <div>
              <h2 className="font-serif text-xl text-white mb-1">{meta.label}</h2>
              <p
                className="text-xs font-serif tracking-widest uppercase"
                style={{ color: meta.color }}
              >
                {chain}
              </p>
            </div>
 
            <p className="text-purple-200/70 font-body text-sm leading-relaxed">
              {meta.description}
            </p>
 
            {/* Progress bar */}
            <div className="w-full">
              <div className="flex justify-between text-xs text-purple-400 font-serif mb-1.5">
                <span>
                  {solvedCount} / {total} solved
                </span>
                {completed && (
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> Complete
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 rounded-full bg-purple-950/60 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%`, backgroundColor: meta.color }}
                />
              </div>
            </div>
 
            <div
              className="mt-1 px-6 py-2 rounded-full text-sm font-serif border border-current/30 flex items-center gap-2"
              style={{ color: meta.color }}
            >
              {completed ? "Revisit the path" : started ? "Continue" : "Begin"}
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
