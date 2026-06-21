// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_clerk_id", ["clerkId"]),

  // One row per (user, chain) — tracks how far the seeker has progressed.
  puzzleProgress: defineTable({
    userId: v.string(),
    chain: v.string(), // "destiny" | "love" | "wealth" | "warning" | "blessing"
    currentOrder: v.number(), // next puzzle order to attempt (1-based)
    solvedPuzzleIds: v.array(v.string()),
    completedAt: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_chain", ["userId", "chain"]),

  // Every solved puzzle is archived here for the "Ancient Scrolls" history page.
  attempts: defineTable({
    userId: v.string(),
    puzzleId: v.string(),
    chain: v.string(),
    title: v.string(),
    successText: v.string(),
    omen: v.string(),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_chain", ["userId", "chain"]),

  // ── Online lobby ──────────────────────────────────────────────────────

  // A multiplayer room. Players gather here before a match starts.
  rooms: defineTable({
    name: v.string(),
    hostId: v.string(),
    hostName: v.string(),
    status: v.union(
      v.literal("waiting"),
      v.literal("playing"),
      v.literal("finished"),
    ),
    maxPlayers: v.number(),
    chain: v.optional(v.string()), // chosen path, picked by host in the waiting room
    playerIds: v.array(v.string()),
    createdAt: v.number(),
  }).index("by_status", ["status"]),

  // One row per (room, player). Score accumulates across a match.
  players: defineTable({
    roomId: v.id("rooms"),
    userId: v.string(),
    name: v.string(),
    avatarUrl: v.optional(v.string()),
    isBot: v.boolean(),
    isReady: v.boolean(),
    isConnected: v.boolean(),
    seatIndex: v.number(),
    score: v.number(),
  })
    .index("by_room", ["roomId"])
    .index("by_user_room", ["userId", "roomId"]),

  // Simple in-room chat.
  messages: defineTable({
    roomId: v.id("rooms"),
    userId: v.string(),
    userName: v.string(),
    text: v.string(),
    createdAt: v.number(),
  }).index("by_room", ["roomId"]),

  // The live state of a turn-based match. One active row per room.
  matches: defineTable({
    roomId: v.id("rooms"),
    chain: v.string(),
    currentOrder: v.number(), // which puzzle (1-based) is currently in play
    turnOrder: v.array(v.string()), // userIds in seating order
    currentTurnIndex: v.number(), // index into turnOrder
    solvedPuzzleIds: v.array(v.string()),
    status: v.union(v.literal("active"), v.literal("finished")),
    winnerIds: v.optional(v.array(v.string())), // ties share the win
    updatedAt: v.number(),
  }).index("by_room", ["roomId"]),
});
