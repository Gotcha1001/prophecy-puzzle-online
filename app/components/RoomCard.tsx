// app/components/RoomCard.tsx
"use client";
import { motion } from "framer-motion";
import { Users, Crown } from "lucide-react";

interface RoomCardProps {
  name: string;
  hostName: string;
  playerCount: number;
  maxPlayers: number;
  onJoin: () => void;
  joining: boolean;
}

export function RoomCard({
  name,
  hostName,
  playerCount,
  maxPlayers,
  onJoin,
  joining,
}: RoomCardProps) {
  const full = playerCount >= maxPlayers;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mystical-card rounded-xl p-5 flex items-center justify-between gap-4"
    >
      <div className="min-w-0">
        <p className="font-serif text-purple-100 truncate">{name}</p>
        <p className="text-xs text-purple-400 flex items-center gap-1 mt-1">
          <Crown className="w-3 h-3 text-amber-400" />
          Hosted by {hostName}
        </p>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <span className="text-sm text-purple-300 flex items-center gap-1">
          <Users className="w-4 h-4" />
          {playerCount}/{maxPlayers}
        </span>
        <button
          onClick={onJoin}
          disabled={full || joining}
          className="btn-mystical px-4 py-2 rounded-lg text-sm font-serif disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {full ? "Full" : joining ? "Joining…" : "Join"}
        </button>
      </div>
    </motion.div>
  );
}
