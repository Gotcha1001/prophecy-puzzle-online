// convex/match.ts
import { v } from "convex/values";
import {
  mutation,
  query,
  internalMutation,
  type MutationCtx,
} from "./_generated/server";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import {
  getChainPuzzles,
  getPuzzleByChainAndOrder,
  type ChainCategory,
} from "../lib/puzzles";

const BOT_CORRECT_CHANCE = 0.6; // bots answer correctly 60% of the time
const BOT_THINK_MS = 1800;

export const getMatch = query({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    return await ctx.db
      .query("matches")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .first();
  },
});

export const startMatch = mutation({
  args: { roomId: v.id("rooms"), requesterId: v.string() },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error("Room not found");
    if (room.hostId !== args.requesterId)
      throw new Error("Only the host can begin the match");
    if (room.status !== "waiting") throw new Error("Match already started");
    if (!room.chain) throw new Error("Choose a path before starting");

    const players = await ctx.db
      .query("players")
      .withIndex("by_room", (q) => q.eq("roomId", args.roomId))
      .collect();

    if (players.length < 2)
      throw new Error("At least two seekers (or one plus a bot) are needed");

    const notReady = players.filter((p) => !p.isBot && !p.isReady);
    if (notReady.length > 0)
      throw new Error("All seekers must be ready before the match begins");

    const turnOrder = players
      .sort((a, b) => a.seatIndex - b.seatIndex)
      .map((p) => p.userId);

    // Reset scores for a clean start.
    for (const p of players) {
      await ctx.db.patch(p._id, { score: 0 });
    }

    await ctx.db.insert("matches", {
      roomId: args.roomId,
      chain: room.chain,
      currentOrder: 1,
      turnOrder,
      currentTurnIndex: 0,
      solvedPuzzleIds: [],
      status: "active",
      updatedAt: Date.now(),
    });

    await ctx.db.patch(args.roomId, { status: "playing" });

    await maybeScheduleBotTurn(ctx, args.roomId, turnOrder[0]);
  },
});

export const submitTurnAnswer = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    choiceId: v.string(),
  },
  handler: async (ctx, args) => {
    return await resolveTurn(ctx, args.roomId, args.userId, args.choiceId);
  },
});

// Internal — invoked by the scheduler when it's a bot's turn.
export const botTurn = internalMutation({
  args: { roomId: v.id("rooms"), botId: v.string() },
  handler: async (ctx, { roomId, botId }) => {
    const match = await ctx.db
      .query("matches")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .first();
    if (!match || match.status !== "active") return;

    const currentPlayer = match.turnOrder[match.currentTurnIndex];
    if (currentPlayer !== botId) return; // stale scheduled call, turn already moved

    const puzzle = getPuzzleByChainAndOrder(
      match.chain as ChainCategory,
      match.currentOrder,
    );
    if (!puzzle) return;

    const willBeCorrect = Math.random() < BOT_CORRECT_CHANCE;
    const choiceId = willBeCorrect
      ? puzzle.correctOptionId
      : (puzzle.options.find((o) => o.id !== puzzle.correctOptionId)?.id ??
        puzzle.correctOptionId);

    await resolveTurn(ctx, roomId, botId, choiceId);
  },
});

// Shared resolution logic used by both human submissions and bot turns.
async function resolveTurn(
  ctx: MutationCtx,
  roomId: Id<"rooms">,
  userId: string,
  choiceId: string,
) {
  const match = await ctx.db
    .query("matches")
    .withIndex("by_room", (q) => q.eq("roomId", roomId))
    .first();
  if (!match) throw new Error("No active match");
  if (match.status !== "active") throw new Error("Match has ended");

  const currentPlayer = match.turnOrder[match.currentTurnIndex];
  if (currentPlayer !== userId) throw new Error("It is not your turn");

  const puzzle = getPuzzleByChainAndOrder(
    match.chain as ChainCategory,
    match.currentOrder,
  );
  if (!puzzle) throw new Error("Puzzle not found");

  const correct = puzzle.correctOptionId === choiceId;
  const nextTurnIndex = (match.currentTurnIndex + 1) % match.turnOrder.length;

  if (correct) {
    const player = await ctx.db
      .query("players")
      .withIndex("by_user_room", (q) =>
        q.eq("userId", userId).eq("roomId", roomId),
      )
      .first();
    if (player) await ctx.db.patch(player._id, { score: player.score + 1 });

    const chainLength = getChainPuzzles(match.chain as ChainCategory).length;
    const nextOrder = match.currentOrder + 1;
    const solvedPuzzleIds = [...match.solvedPuzzleIds, puzzle.id];

    if (nextOrder > chainLength) {
      // Chain complete — determine the winner(s) by score.
      const players = await ctx.db
        .query("players")
        .withIndex("by_room", (q) => q.eq("roomId", roomId))
        .collect();
      const topScore = Math.max(...players.map((p) => p.score));
      const winnerIds = players
        .filter((p) => p.score === topScore)
        .map((p) => p.userId);

      await ctx.db.patch(match._id, {
        status: "finished",
        solvedPuzzleIds,
        winnerIds,
        updatedAt: Date.now(),
      });
      await ctx.db.patch(roomId, { status: "finished" });
      return { correct, matchFinished: true };
    }

    await ctx.db.patch(match._id, {
      currentOrder: nextOrder,
      currentTurnIndex: nextTurnIndex,
      solvedPuzzleIds,
      updatedAt: Date.now(),
    });
  } else {
    await ctx.db.patch(match._id, {
      currentTurnIndex: nextTurnIndex,
      updatedAt: Date.now(),
    });
  }

  await maybeScheduleBotTurn(ctx, roomId, match.turnOrder[nextTurnIndex]);

  return { correct, matchFinished: false };
}

async function maybeScheduleBotTurn(
  ctx: MutationCtx,
  roomId: Id<"rooms">,
  nextUserId: string,
) {
  if (!nextUserId?.startsWith("bot_")) return;
  await ctx.scheduler.runAfter(BOT_THINK_MS, internal.match.botTurn, {
    roomId,
    botId: nextUserId,
  });
}
