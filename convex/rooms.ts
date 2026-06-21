// convex/rooms.ts
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { chainOrder } from "../lib/puzzles";

export const listOpenRooms = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("rooms")
      .withIndex("by_status", (q) => q.eq("status", "waiting"))
      .order("desc")
      .take(20);
  },
});

export const getRoom = query({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    return await ctx.db.get(roomId);
  },
});

export const getRoomPlayers = query({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    const players = await ctx.db
      .query("players")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .collect();
    return players.sort((a, b) => a.seatIndex - b.seatIndex);
  },
});

export const createRoom = mutation({
  args: {
    name: v.string(),
    hostId: v.string(),
    hostName: v.string(),
    avatarUrl: v.optional(v.string()),
    maxPlayers: v.number(),
  },
  handler: async (ctx, args) => {
    const roomId = await ctx.db.insert("rooms", {
      name: args.name,
      hostId: args.hostId,
      hostName: args.hostName,
      status: "waiting",
      maxPlayers: args.maxPlayers,
      playerIds: [args.hostId],
      createdAt: Date.now(),
    });

    await ctx.db.insert("players", {
      roomId,
      userId: args.hostId,
      name: args.hostName,
      avatarUrl: args.avatarUrl,
      isBot: false,
      isReady: false,
      isConnected: true,
      seatIndex: 0,
      score: 0,
    });

    return roomId;
  },
});

export const joinRoom = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    userName: v.string(),
    avatarUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error("Room not found");
    if (room.status !== "waiting") throw new Error("Match already started");
    if (room.playerIds.length >= room.maxPlayers)
      throw new Error("Room is full");
    if (room.playerIds.includes(args.userId)) return args.roomId;

    const players = await ctx.db
      .query("players")
      .withIndex("by_room", (q) => q.eq("roomId", args.roomId))
      .collect();

    await ctx.db.patch(args.roomId, {
      playerIds: [...room.playerIds, args.userId],
    });

    await ctx.db.insert("players", {
      roomId: args.roomId,
      userId: args.userId,
      name: args.userName,
      avatarUrl: args.avatarUrl,
      isBot: false,
      isReady: false,
      isConnected: true,
      seatIndex: players.length,
      score: 0,
    });

    return args.roomId;
  },
});

const BOT_NAMES = ["Oracle Bot Vesper", "Oracle Bot Thorne", "Oracle Bot Lyra"];

export const addBot = mutation({
  args: {
    roomId: v.id("rooms"),
    requesterId: v.string(),
  },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error("Room not found");
    if (room.hostId !== args.requesterId)
      throw new Error("Only the host can add an oracle bot");
    if (room.status !== "waiting") throw new Error("Match already started");
    if (room.playerIds.length >= room.maxPlayers)
      throw new Error("Room is full");

    const players = await ctx.db
      .query("players")
      .withIndex("by_room", (q) => q.eq("roomId", args.roomId))
      .collect();

    const botCount = players.filter((p) => p.isBot).length;
    const botId = `bot_${Date.now()}`;
    const botName = BOT_NAMES[botCount] ?? `Oracle Bot ${botCount + 1}`;

    await ctx.db.patch(args.roomId, {
      playerIds: [...room.playerIds, botId],
    });

    await ctx.db.insert("players", {
      roomId: args.roomId,
      userId: botId,
      name: botName,
      isBot: true,
      isReady: true,
      isConnected: true,
      seatIndex: players.length,
      score: 0,
    });
  },
});

export const setChain = mutation({
  args: {
    roomId: v.id("rooms"),
    requesterId: v.string(),
    chain: v.string(),
  },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error("Room not found");
    if (room.hostId !== args.requesterId)
      throw new Error("Only the host can choose the path");
    if (!chainOrder.includes(args.chain as (typeof chainOrder)[number]))
      throw new Error("Unknown path");

    await ctx.db.patch(args.roomId, { chain: args.chain });
  },
});

export const setReady = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    isReady: v.boolean(),
  },
  handler: async (ctx, args) => {
    const player = await ctx.db
      .query("players")
      .withIndex("by_user_room", (q) =>
        q.eq("userId", args.userId).eq("roomId", args.roomId),
      )
      .first();

    if (player) {
      await ctx.db.patch(player._id, { isReady: args.isReady });
    }
  },
});

export const leaveRoom = mutation({
  args: { roomId: v.id("rooms"), userId: v.string() },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) return;

    const player = await ctx.db
      .query("players")
      .withIndex("by_user_room", (q) =>
        q.eq("userId", args.userId).eq("roomId", args.roomId),
      )
      .first();

    if (player) await ctx.db.delete(player._id);

    const newPlayerIds = room.playerIds.filter((id) => id !== args.userId);
    if (newPlayerIds.length === 0) {
      await ctx.db.delete(args.roomId);
      return;
    }

    // Host left — hand the room to the next human if possible, else the next seat.
    if (room.hostId === args.userId) {
      const remaining = await ctx.db
        .query("players")
        .withIndex("by_room", (q) => q.eq("roomId", args.roomId))
        .collect();
      const nextHost = remaining.find((p) => !p.isBot) ?? remaining[0] ?? null;

      await ctx.db.patch(args.roomId, {
        playerIds: newPlayerIds,
        hostId: nextHost?.userId ?? newPlayerIds[0],
        hostName: nextHost?.name ?? "Unknown",
      });
    } else {
      await ctx.db.patch(args.roomId, { playerIds: newPlayerIds });
    }
  },
});

export const sendMessage = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    userName: v.string(),
    text: v.string(),
  },
  handler: async (ctx, args) => {
    if (!args.text.trim()) return;
    await ctx.db.insert("messages", {
      roomId: args.roomId,
      userId: args.userId,
      userName: args.userName,
      text: args.text.trim().slice(0, 280),
      createdAt: Date.now(),
    });
  },
});

export const getMessages = query({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .order("asc")
      .take(50);
  },
});

export const resetRoom = mutation({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    const room = await ctx.db.get(roomId);
    if (!room) throw new Error("Room not found");

    const oldMatch = await ctx.db
      .query("matches")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .first();
    if (oldMatch) await ctx.db.delete(oldMatch._id);

    const players = await ctx.db
      .query("players")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .collect();
    for (const player of players) {
      await ctx.db.patch(player._id, {
        isReady: player.isBot, // bots are always ready
        score: 0,
      });
    }

    await ctx.db.patch(roomId, { status: "waiting" });
  },
});
