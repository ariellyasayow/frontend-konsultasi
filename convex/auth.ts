import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import type { Doc } from "./_generated/dataModel";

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

    if (args.password !== user.passwordHash) {
      throw new Error("Invalid email or password");
    }

    await ctx.db.patch(user._id, { lastLoginAt: Date.now() });

    if (user.role === "mahasiswa") {
      const mahasiswa = await ctx.db
        .query("mahasiswa")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa, dosen: null, admin: null };
    }

    if (user.role === "dosen") {
      const dosen = await ctx.db
        .query("dosen")
        .withIndex("by_user", (q: any) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen, admin: null };
    }

    if (user.role === "admin") {
      const admin = await (ctx.db as any)
        .query("admins")
        .withIndex("by_user", (q: any) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen: null, admin };
    }

    return { user, mahasiswa: null, dosen: null, admin: null };
  },
});

export const loginWithClerkEmailDemo = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();

    if (!user || !user.isActive) {
      throw new Error("Email Clerk belum terdaftar atau akun belum aktif. Hubungi admin.");
    }

    await ctx.db.patch(user._id, { lastLoginAt: Date.now() });

    if (user.role === "mahasiswa") {
      const mahasiswa = await ctx.db
        .query("mahasiswa")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa, dosen: null, admin: null };
    }

    if (user.role === "dosen") {
      const dosen = await ctx.db
        .query("dosen")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen, admin: null };
    }

    if (user.role === "admin") {
      const admin = await (ctx.db as any)
        .query("admins")
        .withIndex("by_user", (q: any) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen: null, admin };
    }

    return { user, mahasiswa: null, dosen: null, admin: null };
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
        .withIndex("by_user", (q: any) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa, dosen: null, admin: null };
    }

    if (user.role === "dosen") {
      const dosen = await ctx.db
        .query("dosen")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen, admin: null };
    }

    if (user.role === "admin") {
      const admin = await (ctx.db as any)
        .query("admins")
        .withIndex("by_user", (q: any) => q.eq("userId", user._id))
        .unique();
      return { user, mahasiswa: null, dosen: null, admin };
    }

    return { user, mahasiswa: null, dosen: null, admin: null };
  },
});

export const currentClerkUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return null;
    }

    const email = identity.email?.trim().toLowerCase();
    let user: Doc<"users"> | null = null;
    let mahasiswa: Doc<"mahasiswa"> | null = null;
    let dosen: Doc<"dosen"> | null = null;
    let admin: any = null;

    if (email) {
      user = await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", email))
        .unique();

      if (user) {
        const userId = user._id;

        if (user.role === "mahasiswa") {
          mahasiswa = await ctx.db
            .query("mahasiswa")
            .withIndex("by_user", (q: any) => q.eq("userId", userId))
            .unique();
        }

        if (user.role === "dosen") {
          dosen = await ctx.db
            .query("dosen")
            .withIndex("by_user", (q: any) => q.eq("userId", userId))
            .unique();
        }

        if (user.role === "admin") {
          admin = await (ctx.db as any)
            .query("admins")
            .withIndex("by_user", (q: any) => q.eq("userId", userId))
            .unique();
        }
      }
    }

    return {
      identity: {
        tokenIdentifier: identity.tokenIdentifier,
        subject: identity.subject,
        issuer: identity.issuer,
        name: identity.name,
        email: identity.email,
        emailVerified: identity.emailVerified,
        pictureUrl: identity.pictureUrl,
      },
      user,
      mahasiswa,
      dosen,
      admin,
    };
  },
});

