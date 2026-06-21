// // convex/puzzles.ts
// import { v } from "convex/values";
// import { mutation, query } from "./_generated/server";
// import { getPuzzleByChainAndOrder, chainOrder, getChainPuzzles } from "../lib/puzzles";

// // Returns progress for every chain, seeding a fresh row (in memory, not yet
// // persisted) for chains the user hasn't started.
// export const getProgress = query({
//   args: {},
//   handler: async (ctx) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if (!identity) return [];

//     const rows = await ctx.db
//       .query("puzzleProgress")
//       .withIndex("by_user", (q) => q.eq("userId", identity.subject))
//       .collect();

//     const byChain = new Map(rows.map((r) => [r.chain, r]));

//     return chainOrder.map((chain) => {
//       const existing = byChain.get(chain);
//       const total = getChainPuzzles(chain).length;
//       return {
//         chain,
//         currentOrder: existing?.currentOrder ?? 1,
//         solvedCount: existing?.solvedPuzzleIds.length ?? 0,
//         total,
//         completedAt: existing?.completedAt,
//       };
//     });
//   },
// });

// // Submits an answer for the current puzzle in a chain. Correctness is checked
// // SERVER-SIDE against the puzzle data — the client never tells us if it was right.
// export const submitAnswer = mutation({
//   args: {
//     chain: v.string(),
//     selectedOptionId: v.string(),
//   },
//   handler: async (ctx, { chain, selectedOptionId }) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if (!identity) throw new Error("Not authenticated");

//     const existing = await ctx.db
//       .query("puzzleProgress")
//       .withIndex("by_user_chain", (q) =>
//         q.eq("userId", identity.subject).eq("chain", chain),
//       )
//       .first();

//     const currentOrder = existing?.currentOrder ?? 1;
//     const puzzle = getPuzzleByChainAndOrder(chain as never, currentOrder);

//     if (!puzzle) {
//       throw new Error("No active puzzle for this chain — it may already be complete.");
//     }

//     const correct = puzzle.correctOptionId === selectedOptionId;

//     if (!correct) {
//       return { correct: false, failText: puzzle.failText };
//     }

//     const solvedPuzzleIds = [...(existing?.solvedPuzzleIds ?? []), puzzle.id];
//     const nextOrder = currentOrder + 1;
//     const chainTotal = getChainPuzzles(chain as never).length;
//     const justCompleted = nextOrder > chainTotal;

//     if (existing) {
//       await ctx.db.patch(existing._id, {
//         currentOrder: nextOrder,
//         solvedPuzzleIds,
//         completedAt: justCompleted ? Date.now() : existing.completedAt,
//         updatedAt: Date.now(),
//       });
//     } else {
//       await ctx.db.insert("puzzleProgress", {
//         userId: identity.subject,
//         chain,
//         currentOrder: nextOrder,
//         solvedPuzzleIds,
//         completedAt: justCompleted ? Date.now() : undefined,
//         updatedAt: Date.now(),
//       });
//     }

//     await ctx.db.insert("attempts", {
//       userId: identity.subject,
//       puzzleId: puzzle.id,
//       chain,
//       title: puzzle.title,
//       successText: puzzle.successText,
//       omen: puzzle.omen,
//       createdAt: Date.now(),
//     });

//     return {
//       correct: true,
//       successText: puzzle.successText,
//       omen: puzzle.omen,
//       chainComplete: justCompleted,
//     };
//   },
// });

// export const getHistory = query({
//   args: {
//     chain: v.optional(v.string()),
//   },
//   handler: async (ctx, { chain }) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if (!identity) return [];

//     const q = ctx.db.query("attempts");

//     if (chain) {
//       return await q
//         .withIndex("by_user_chain", (qb) =>
//           qb.eq("userId", identity.subject).eq("chain", chain),
//         )
//         .order("desc")
//         .take(100);
//     }

//     return await q
//       .withIndex("by_user", (qb) => qb.eq("userId", identity.subject))
//       .order("desc")
//       .take(100);
//   },
// });

// export const deleteAttempt = mutation({
//   args: { id: v.id("attempts") },
//   handler: async (ctx, { id }) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if (!identity) throw new Error("Not authenticated");

//     const attempt = await ctx.db.get(id);
//     if (!attempt || attempt.userId !== identity.subject) {
//       throw new Error("Not authorized");
//     }

//     await ctx.db.delete(id);
//   },
// });

// convex/puzzles.ts
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import {
  getPuzzleByChainAndOrder,
  chainOrder,
  getChainPuzzles,
} from "../lib/puzzles";

// Returns progress for every chain, seeding a fresh row (in memory, not yet
// persisted) for chains the user hasn't started.
export const getProgress = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const rows = await ctx.db
      .query("puzzleProgress")
      .withIndex("by_user", (q) => q.eq("userId", identity.subject))
      .collect();

    const byChain = new Map(rows.map((r) => [r.chain, r]));

    return chainOrder.map((chain) => {
      const existing = byChain.get(chain);
      const total = getChainPuzzles(chain).length;
      return {
        chain,
        currentOrder: existing?.currentOrder ?? 1,
        solvedCount: existing?.solvedPuzzleIds.length ?? 0,
        total,
        completedAt: existing?.completedAt,
      };
    });
  },
});

// Submits an answer for the current puzzle in a chain. Correctness is checked
// SERVER-SIDE against the puzzle data — the client never tells us if it was right.
export const submitAnswer = mutation({
  args: {
    chain: v.string(),
    selectedOptionId: v.string(),
  },
  handler: async (ctx, { chain, selectedOptionId }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const existing = await ctx.db
      .query("puzzleProgress")
      .withIndex("by_user_chain", (q) =>
        q.eq("userId", identity.subject).eq("chain", chain),
      )
      .first();

    const currentOrder = existing?.currentOrder ?? 1;
    const puzzle = getPuzzleByChainAndOrder(chain as never, currentOrder);

    if (!puzzle) {
      throw new Error(
        "No active puzzle for this chain — it may already be complete.",
      );
    }

    const correct = puzzle.correctOptionId === selectedOptionId;

    if (!correct) {
      return { correct: false, failText: puzzle.failText };
    }

    const solvedPuzzleIds = [...(existing?.solvedPuzzleIds ?? []), puzzle.id];
    const nextOrder = currentOrder + 1;
    const chainTotal = getChainPuzzles(chain as never).length;
    const justCompleted = nextOrder > chainTotal;

    if (existing) {
      await ctx.db.patch(existing._id, {
        currentOrder: nextOrder,
        solvedPuzzleIds,
        completedAt: justCompleted ? Date.now() : existing.completedAt,
        updatedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("puzzleProgress", {
        userId: identity.subject,
        chain,
        currentOrder: nextOrder,
        solvedPuzzleIds,
        completedAt: justCompleted ? Date.now() : undefined,
        updatedAt: Date.now(),
      });
    }

    await ctx.db.insert("attempts", {
      userId: identity.subject,
      puzzleId: puzzle.id,
      chain,
      title: puzzle.title,
      successText: puzzle.successText,
      omen: puzzle.omen,
      createdAt: Date.now(),
    });

    return {
      correct: true,
      successText: puzzle.successText,
      omen: puzzle.omen,
      chainComplete: justCompleted,
    };
  },
});

export const getHistory = query({
  args: {
    chain: v.optional(v.string()),
  },
  handler: async (ctx, { chain }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const q = ctx.db.query("attempts");

    if (chain) {
      return await q
        .withIndex("by_user_chain", (qb) =>
          qb.eq("userId", identity.subject).eq("chain", chain),
        )
        .order("desc")
        .take(100);
    }

    return await q
      .withIndex("by_user", (qb) => qb.eq("userId", identity.subject))
      .order("desc")
      .take(100);
  },
});

export const deleteAttempt = mutation({
  args: { id: v.id("attempts") },
  handler: async (ctx, { id }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const attempt = await ctx.db.get(id);
    if (!attempt || attempt.userId !== identity.subject) {
      throw new Error("Not authorized");
    }

    await ctx.db.delete(id);
  },
});
