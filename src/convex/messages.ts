import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query, MutationCtx, QueryCtx } from "./_generated/server";
import { v } from "convex/values";

/** The site owner — the only account allowed to read the Command Center. */
export const OWNER_EMAIL = "naikomkar1001@gmail.com";

async function isOwner(
  ctx: QueryCtx | MutationCtx,
): Promise<boolean> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) return false;
  const user = await ctx.db.get(userId);
  return user?.email === OWNER_EMAIL;
}

/** Public — stores a transmission from the contact form. */
export const sendMessage = mutation({
  args: {
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("messages", {
      firstName: args.firstName,
      lastName: args.lastName,
      email: args.email,
      message: args.message,
      read: false,
      createdAt: Date.now(),
    });
  },
});

/** Owner-only — all incoming transmissions, newest first. */
export const listMessages = query({
  args: {},
  handler: async (ctx) => {
    if (!(await isOwner(ctx))) return null;
    return await ctx.db.query("messages").order("desc").collect();
  },
});

/** Owner-only — toggle the read flag. */
export const markMessageRead = mutation({
  args: { id: v.id("messages"), read: v.boolean() },
  handler: async (ctx, { id, read }) => {
    if (!(await isOwner(ctx))) throw new Error("Unauthorized");
    await ctx.db.patch(id, { read });
  },
});

/** Owner-only — delete a transmission. */
export const deleteMessage = mutation({
  args: { id: v.id("messages") },
  handler: async (ctx, { id }) => {
    if (!(await isOwner(ctx))) throw new Error("Unauthorized");
    await ctx.db.delete(id);
  },
});