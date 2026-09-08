import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { OWNER_EMAIL } from "./messages";

/** Public — visitors can comment on a project dossier. */
export const addComment = mutation({
  args: {
    projectSlug: v.string(),
    name: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("comments", {
      projectSlug: args.projectSlug,
      name: args.name,
      message: args.message,
      createdAt: Date.now(),
    });
  },
});

/** Public — comments for a single project dossier, newest first. */
export const listByProject = query({
  args: { projectSlug: v.string() },
  handler: async (ctx, { projectSlug }) => {
    return await ctx.db
      .query("comments")
      .withIndex("by_project", (q) => q.eq("projectSlug", projectSlug))
      .order("desc")
      .collect();
  },
});

/** Owner-only — every comment across all dossiers, newest first. */
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const user = await ctx.db.get(userId);
    if (user?.email !== OWNER_EMAIL) return null;
    return await ctx.db.query("comments").order("desc").collect();
  },
});

/** Owner-only — remove a comment. */
export const deleteComment = mutation({
  args: { id: v.id("comments") },
  handler: async (ctx, { id }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Unauthorized");
    const user = await ctx.db.get(userId);
    if (user?.email !== OWNER_EMAIL) throw new Error("Unauthorized");
    await ctx.db.delete(id);
  },
});