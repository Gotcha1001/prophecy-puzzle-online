// app/dashboard/match/[roomId]/page.tsx
"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation, useQuery } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { Loader2, Crown, Trophy } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { CrystalBall } from "../../../components/CrystalBall";

import { MatchScoreboard } from "../../../components/MatchScoreboard";
import {
  chainMeta,
  getPuzzleByChainAndOrder,
  type ChainCategory,
} from "@/lib/puzzles";
import type { Id } from "@/convex/_generated/dataModel";
import { TurnAttempt } from "@/app/components/TurnAttempt";

export default function MatchPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useUser();
  const roomId = params.roomId as Id<"rooms">;

  const room = useQuery(api.rooms.getRoom, { roomId });
  const players = useQuery(api.rooms.getRoomPlayers, { roomId });
  const match = useQuery(api.match.getMatch, { roomId });
  const submitTurnAnswer = useMutation(api.match.submitTurnAnswer);
  const resetRoom = useMutation(api.rooms.resetRoom);
  const leaveRoom = useMutation(api.rooms.leaveRoom);

  // Navigating away on an external condition (the room being deleted) is a
  // legitimate effect — it's a one-way side effect on the router, not a
  // setState call driving this component's own render.
  useEffect(() => {
    if (room === null) router.replace("/dashboard/lobby");
  }, [room, router]);

  if (!room || !players || match === undefined || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-purple-400 font-body">
          The match hasn&apos;t begun yet.
        </p>
      </div>
    );
  }

  const meta = chainMeta[match.chain as ChainCategory];
  const isMyTurn = match.turnOrder[match.currentTurnIndex] === user.id;
  const currentTurnPlayer = players.find(
    (p) => p.userId === match.turnOrder[match.currentTurnIndex],
  );

  async function handleRematch() {
    await resetRoom({ roomId });
    router.push(`/dashboard/room/${roomId}`);
  }

  // ── Match finished ──────────────────────────────────────────────────
  if (match.status === "finished") {
    const sorted = [...players].sort((a, b) => b.score - a.score);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 max-w-md w-full"
        >
          <div className="flex justify-center animate-float">
            <CrystalBall size="md" glowing />
          </div>
          <Trophy className="w-8 h-8 text-amber-400 mx-auto" />
          <h1 className="font-serif text-3xl text-white glow-text">
            The {meta.label} is Complete
          </h1>
          <div className="mystical-card rounded-xl p-5 space-y-2">
            {sorted.map((p, i) => (
              <div
                key={p.userId}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-purple-100 flex items-center gap-2">
                  {i === 0 && <Crown className="w-4 h-4 text-amber-400" />}
                  {p.name}
                </span>
                <span className="text-purple-300">{p.score}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.push("/dashboard/lobby")}
              className="px-5 py-2.5 rounded-lg border border-purple-700/50 text-purple-300 hover:border-fuchsia-500/50 font-serif text-sm"
            >
              Back to Lobby
            </button>
            {room.hostId === user.id && (
              <button
                onClick={handleRematch}
                className="btn-mystical px-5 py-2.5 rounded-lg font-serif text-sm"
              >
                ✦ Rematch
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Active match ─────────────────────────────────────────────────────
  const puzzle = getPuzzleByChainAndOrder(
    match.chain as ChainCategory,
    match.currentOrder,
  );
  if (!puzzle) return null;

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="grid lg:grid-cols-[1fr_260px] gap-6">
        <div>
          <div className="text-center mb-6">
            <p
              className="font-serif text-xs tracking-[0.4em] uppercase mb-2"
              style={{ color: meta.color }}
            >
              {meta.symbol} {meta.label} · Riddle {match.currentOrder} of 5
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={isMyTurn ? "mine" : currentTurnPlayer?.userId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-serif text-lg text-purple-200"
              >
                {isMyTurn
                  ? "It is your turn, seeker"
                  : `Waiting on ${currentTurnPlayer?.name ?? "…"}`}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex justify-center mb-6">
            <CrystalBall size="sm" glowing={isMyTurn} />
          </div>

          {/* key={`${currentOrder}-${currentTurnIndex}`} forces a clean
              remount per turn, which is what resets TurnAttempt's local
              answer state — no effect needed. */}
          <TurnAttempt
            key={`${match.currentOrder}-${match.currentTurnIndex}`}
            puzzle={puzzle}
            isMyTurn={isMyTurn}
            onSubmit={(choiceId) =>
              submitTurnAnswer({ roomId, userId: user.id, choiceId })
            }
          />

          <button
            onClick={() => leaveRoom({ roomId, userId: user.id })}
            className="text-purple-600 hover:text-purple-300 text-xs underline mx-auto block"
          >
            Forfeit and leave
          </button>
        </div>

        <MatchScoreboard
          players={players}
          currentTurnUserId={match.turnOrder[match.currentTurnIndex]}
          hostId={room.hostId}
        />
      </div>
    </div>
  );
}
