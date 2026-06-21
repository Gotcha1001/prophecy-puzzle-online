// app/dashboard/room/[roomId]/page.tsx
"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { Loader2 } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { WaitingRoom } from "../../../components/WaitingRoom";
import type { Id } from "@/convex/_generated/dataModel";

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useUser();
  const roomId = params.roomId as Id<"rooms">;

  const room = useQuery(api.rooms.getRoom, { roomId });
  const players = useQuery(api.rooms.getRoomPlayers, { roomId });
  const messages = useQuery(api.rooms.getMessages, { roomId });

  useEffect(() => {
    if (room?.status === "playing") {
      router.replace(`/dashboard/match/${roomId}`);
    }
    if (room === null) {
      router.replace("/dashboard/lobby");
    }
  }, [room, roomId, router]);

  if (!room || !players || !messages || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 max-w-5xl mx-auto">
      <WaitingRoom
        roomId={roomId}
        roomName={room.name}
        hostId={room.hostId}
        chain={room.chain}
        maxPlayers={room.maxPlayers}
        players={players}
        messages={messages}
        currentUserId={user.id}
        currentUserName={user.firstName || user.username || "A Seeker"}
      />
    </div>
  );
}
