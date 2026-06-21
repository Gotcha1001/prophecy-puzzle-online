// app/dashboard/lobby/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useMutation, useQuery } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { Users, Plus, Loader2 } from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { RoomCard } from "../../components/RoomCard";

export default function LobbyPage() {
  const router = useRouter();
  const { user } = useUser();
  const rooms = useQuery(api.rooms.listOpenRooms);
  const createRoom = useMutation(api.rooms.createRoom);
  const joinRoom = useMutation(api.rooms.joinRoom);

  const [creating, setCreating] = useState(false);
  const [roomName, setRoomName] = useState("");
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [busy, setBusy] = useState(false);
  const [joiningId, setJoiningId] = useState<Id<"rooms"> | null>(null);

  const displayName = user?.firstName || user?.username || "A Seeker";

  async function handleCreate() {
    if (!user) return;
    setBusy(true);
    try {
      const roomId = await createRoom({
        name: roomName.trim() || `${displayName}'s Gathering`,
        hostId: user.id,
        hostName: displayName,
        avatarUrl: user.imageUrl,
        maxPlayers,
      });
      router.push(`/dashboard/room/${roomId}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleJoin(roomId: Id<"rooms">) {
    if (!user) return;
    setJoiningId(roomId);
    try {
      await joinRoom({
        roomId,
        userId: user.id,
        userName: displayName,
        avatarUrl: user.imageUrl,
      });
      router.push(`/dashboard/room/${roomId}`);
    } finally {
      setJoiningId(null);
    }
  }

  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 space-y-3"
      >
        <p className="text-fuchsia-400 font-serif text-xs tracking-[0.5em] uppercase">
          ✦ The Gathering ✦
        </p>
        <h1 className="font-serif text-4xl text-white glow-text">
          Solve the Riddles Together
        </h1>
        <p className="text-purple-300/70 font-body text-base max-w-md mx-auto">
          Join an open room, or open one of your own. Seekers take turns
          answering — the spirits remember every score.
        </p>
        <div className="mystical-divider max-w-xs mx-auto" />
      </motion.div>

      {/* Create room */}
      <div className="mystical-card rounded-2xl p-5 mb-8">
        {!creating ? (
          <button
            onClick={() => setCreating(true)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-dashed border-purple-700/50 text-purple-300 hover:border-fuchsia-500/50 hover:text-fuchsia-300 transition-colors font-serif text-sm"
          >
            <Plus className="w-4 h-4" />
            Open a New Room
          </button>
        ) : (
          <div className="space-y-3">
            <input
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder={`${displayName}'s Gathering`}
              className="w-full bg-purple-950/60 border border-purple-800/50 rounded-lg px-3 py-2 text-sm text-purple-100 placeholder:text-purple-600 outline-none focus:border-fuchsia-500/50"
            />
            <div className="flex items-center gap-3">
              <label className="text-sm text-purple-400">Max seekers</label>
              <select
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                className="bg-purple-950/60 border border-purple-800/50 rounded-lg px-2 py-1.5 text-sm text-purple-100"
              >
                {[2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <div className="ml-auto flex gap-2">
                <button
                  onClick={() => setCreating(false)}
                  className="px-4 py-2 rounded-lg text-sm text-purple-400 hover:text-purple-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  disabled={busy}
                  className="btn-mystical px-5 py-2 rounded-lg text-sm font-serif disabled:opacity-50"
                >
                  {busy ? "Opening…" : "Create"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Room list */}
      <div className="space-y-3">
        {rooms === undefined && (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
          </div>
        )}
        {rooms?.length === 0 && (
          <div className="text-center py-12 text-purple-600 flex flex-col items-center gap-2">
            <Users className="w-8 h-8 opacity-40" />
            <p className="text-sm italic">No gatherings are open right now.</p>
          </div>
        )}
        {rooms?.map((room) => (
          <RoomCard
            key={room._id}
            name={room.name}
            hostName={room.hostName}
            playerCount={room.playerIds.length}
            maxPlayers={room.maxPlayers}
            joining={joiningId === room._id}
            onJoin={() => handleJoin(room._id)}
          />
        ))}
      </div>
    </div>
  );
}
