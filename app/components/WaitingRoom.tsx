// app/components/WaitingRoom.tsx
"use client";
import { useState } from "react";
import { useMutation } from "convex/react";
import { Bot, Crown, Check, Send, Loader2 } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { cn, errorMessage } from "@/lib/utils";
import { chainMeta, chainOrder, type ChainCategory } from "@/lib/puzzles";
import type { Id } from "@/convex/_generated/dataModel";

type Player = {
  _id: Id<"players">;
  userId: string;
  name: string;
  isBot: boolean;
  isReady: boolean;
  seatIndex: number;
  score: number;
};

type Message = {
  _id: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: number;
};

interface WaitingRoomProps {
  roomId: Id<"rooms">;
  roomName: string;
  hostId: string;
  chain: string | undefined;
  maxPlayers: number;
  players: Player[];
  messages: Message[];
  currentUserId: string;
  currentUserName: string;
}

export function WaitingRoom({
  roomId,
  roomName,
  hostId,
  chain,
  maxPlayers,
  players,
  messages,
  currentUserId,
  currentUserName,
}: WaitingRoomProps) {
  const [chatText, setChatText] = useState("");
  const [starting, setStarting] = useState(false);
  const [addingBot, setAddingBot] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setChain = useMutation(api.rooms.setChain);
  const setReady = useMutation(api.rooms.setReady);
  const addBot = useMutation(api.rooms.addBot);
  const leaveRoom = useMutation(api.rooms.leaveRoom);
  const sendMessage = useMutation(api.rooms.sendMessage);
  const startMatch = useMutation(api.match.startMatch);

  const isHost = currentUserId === hostId;
  const me = players.find((p) => p.userId === currentUserId);
  const everyoneReady = players.filter((p) => !p.isBot).every((p) => p.isReady);
  const canStart =
    isHost && !!chain && players.length >= 2 && everyoneReady && !starting;

  async function handleStart() {
    setError(null);
    setStarting(true);
    try {
      await startMatch({ roomId, requesterId: currentUserId });
    } catch (e) {
      setError(errorMessage(e, "Could not start the match"));
      setStarting(false);
    }
  }

  async function handleAddBot() {
    setAddingBot(true);
    try {
      await addBot({ roomId, requesterId: currentUserId });
    } catch (e) {
      setError(errorMessage(e, "Could not summon an oracle bot"));
    } finally {
      setAddingBot(false);
    }
  }

  async function handleSend() {
    if (!chatText.trim()) return;
    await sendMessage({
      roomId,
      userId: currentUserId,
      userName: currentUserName,
      text: chatText,
    });
    setChatText("");
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="mystical-card rounded-2xl p-6">
          <h2 className="font-serif text-2xl text-purple-100 mb-1">
            {roomName}
          </h2>
          <p className="text-purple-400 text-sm mb-5">
            Waiting for seekers to gather…
          </p>

          {/* Player seats */}
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {Array.from({ length: maxPlayers }).map((_, seat) => {
              const player = players.find((p) => p.seatIndex === seat);
              return (
                <div
                  key={seat}
                  className={cn(
                    "rounded-xl border px-4 py-3 flex items-center justify-between",
                    player
                      ? "border-purple-700/40 bg-purple-900/20"
                      : "border-dashed border-purple-800/40 bg-transparent",
                  )}
                >
                  {player ? (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        {player.isBot ? (
                          <Bot className="w-4 h-4 text-fuchsia-400 shrink-0" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        )}
                        <span className="text-purple-100 text-sm truncate">
                          {player.name}
                        </span>
                        {player.userId === hostId && (
                          <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        )}
                      </div>
                      {player.isReady ? (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <span className="text-xs text-purple-500 shrink-0">
                          not ready
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-purple-700 text-sm italic">
                      Empty seat
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Chain picker */}
          <p className="text-purple-300 text-sm font-serif mb-2">
            {isHost ? "Choose the path" : "Path"}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
            {chainOrder.map((id) => {
              const meta = chainMeta[id as ChainCategory];
              const selected = chain === id;
              return (
                <button
                  key={id}
                  disabled={!isHost}
                  onClick={() =>
                    setChain({ roomId, requesterId: currentUserId, chain: id })
                  }
                  className={cn(
                    "rounded-lg border px-3 py-3 text-center transition-colors",
                    selected
                      ? "border-fuchsia-500/60 bg-fuchsia-900/20"
                      : "border-purple-800/40 hover:border-purple-600/50",
                    !isHost && "cursor-default",
                  )}
                  style={{ color: meta.color }}
                >
                  <div className="text-lg">{meta.symbol}</div>
                  <div className="text-[11px] text-purple-300 mt-1 leading-tight">
                    {meta.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {!me?.isBot && (
              <button
                onClick={() =>
                  setReady({
                    roomId,
                    userId: currentUserId,
                    isReady: !me?.isReady,
                  })
                }
                className={cn(
                  "px-5 py-2.5 rounded-lg font-serif text-sm border transition-colors",
                  me?.isReady
                    ? "border-emerald-500/50 text-emerald-300 bg-emerald-900/20"
                    : "border-purple-700/50 text-purple-200 hover:border-fuchsia-500/50",
                )}
              >
                {me?.isReady ? "Ready ✓" : "Mark Ready"}
              </button>
            )}

            {isHost && players.length < maxPlayers && (
              <button
                onClick={handleAddBot}
                disabled={addingBot}
                className="px-5 py-2.5 rounded-lg font-serif text-sm border border-purple-700/50 text-purple-300 hover:border-fuchsia-500/50 transition-colors flex items-center gap-2"
              >
                {addingBot ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
                Summon Oracle Bot
              </button>
            )}

            {isHost && (
              <button
                onClick={handleStart}
                disabled={!canStart}
                className="btn-mystical px-6 py-2.5 rounded-lg font-serif text-sm disabled:opacity-40 disabled:cursor-not-allowed ml-auto"
              >
                {starting ? "Opening the path…" : "✦ Begin the Match"}
              </button>
            )}
          </div>

          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
          {!chain && isHost && (
            <p className="text-purple-500 text-xs mt-3">
              Choose a path above before beginning.
            </p>
          )}

          <button
            onClick={() => leaveRoom({ roomId, userId: currentUserId })}
            className="text-purple-500 hover:text-purple-300 text-xs mt-4 underline"
          >
            Leave room
          </button>
        </div>
      </div>

      {/* Chat */}
      <div className="mystical-card rounded-2xl p-5 flex flex-col h-[420px] lg:h-auto">
        <p className="font-serif text-purple-200 text-sm mb-3">Whispers</p>
        <div className="flex-1 overflow-y-auto space-y-2 mb-3 pr-1">
          {messages.length === 0 && (
            <p className="text-purple-600 text-xs italic">No whispers yet…</p>
          )}
          {messages.map((m) => (
            <div key={m._id} className="text-sm">
              <span className="text-fuchsia-400 font-medium">
                {m.userName}:{" "}
              </span>
              <span className="text-purple-200">{m.text}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={chatText}
            onChange={(e) => setChatText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Say something…"
            className="flex-1 bg-purple-950/60 border border-purple-800/50 rounded-lg px-3 py-2 text-sm text-purple-100 placeholder:text-purple-600 outline-none focus:border-fuchsia-500/50"
          />
          <button
            onClick={handleSend}
            className="px-3 py-2 rounded-lg border border-purple-700/50 text-purple-300 hover:border-fuchsia-500/50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
