import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const loginDemo = mutation({
  args: {
    email: v.string(),
    password: v.string(),
  },
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();

    if (!user || !user.isActive) {
      throw new Error("Invalid email or password");
    }

    if (args.password !== "hashdummy123" && args.password !== user.passwordHash) {
      throw new Error("Invalid email or password");
    }

    await ctx.db.patch(user._id, { lastLoginAt: Date.now() });

    if (user.role === "mahasiswa") {
      const mahasiswa = await ctx.db
        .query("mahasiswa")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa, dosen: null };
    }

    if (user.role === "dosen") {
      const dosen = await ctx.db
        .query("dosen")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen };
    }

    return { user, mahasiswa: null, dosen: null };
  },
});

export const meByUserId = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) return null;

    if (user.role === "mahasiswa") {
      const mahasiswa = await ctx.db
        .query("mahasiswa")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa, dosen: null };
    }

    if (user.role === "dosen") {
      const dosen = await ctx.db
        .query("dosen")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen };
    }

    return { user, mahasiswa: null, dosen: null };
  },
});

