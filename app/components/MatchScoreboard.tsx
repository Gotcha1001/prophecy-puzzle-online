// app/components/MatchScoreboard.tsx
"use client";
import { motion } from "framer-motion";
import { Bot, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

type Player = {
  userId: string;
  name: string;
  isBot: boolean;
  score: number;
};

interface MatchScoreboardProps {
  players: Player[];
  currentTurnUserId: string;
  hostId: string;
}

export function MatchScoreboard({
  players,
  currentTurnUserId,
  hostId,
}: MatchScoreboardProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="mystical-card rounded-xl p-4 space-y-2">
      <p className="font-serif text-purple-300 text-xs uppercase tracking-wider mb-2">
        Seekers
      </p>
      {sorted.map((p) => {
        const isTurn = p.userId === currentTurnUserId;
        return (
          <motion.div
            key={p.userId}
            animate={isTurn ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 1.4, repeat: isTurn ? Infinity : 0 }}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2 text-sm",
              isTurn
                ? "bg-fuchsia-900/30 border border-fuchsia-500/40"
                : "bg-purple-950/30 border border-transparent",
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              {p.isBot ? (
                <Bot className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
              ) : (
                <div
                  className={cn(
                    "w-2 h-2 rounded-full shrink-0",
                    isTurn ? "bg-fuchsia-400 animate-pulse" : "bg-purple-600",
                  )}
                />
              )}
              <span className="text-purple-100 truncate">{p.name}</span>
              {p.userId === hostId && (
                <Crown className="w-3 h-3 text-amber-400 shrink-0" />
              )}
            </div>
            <span className="text-purple-300 font-medium shrink-0">
              {p.score}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
