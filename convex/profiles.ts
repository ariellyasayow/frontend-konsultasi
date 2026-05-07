import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const updateCurrentProfile = mutation({
  args: {
    actorUserId: v.id("users"),
    name: v.string(),
    email: v.string(),
    notificationEmailEnabled: v.optional(v.boolean()),
    notificationWhatsappEnabled: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const actor = await ctx.db.get(args.actorUserId);
    if (!actor || !actor.isActive) {
      throw new Error("User is not active or does not exist");
    }

    const duplicateEmailUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();

    if (duplicateEmailUser && duplicateEmailUser._id !== actor._id) {
      throw new Error("Email sudah digunakan oleh akun lain.");
    }

    await ctx.db.patch(actor._id, {
      name: args.name,
      email,
    });

    if (actor.role === "mahasiswa") {
      const mahasiswa = await ctx.db
        .query("mahasiswa")
        .withIndex("by_user", (q) => q.eq("userId", actor._id))
        .unique();

      if (!mahasiswa) throw new Error("Student profile not found");

      await ctx.db.patch(mahasiswa._id, {
        name: args.name,
        email,
        notificationEmailEnabled:
          args.notificationEmailEnabled ?? mahasiswa.notificationEmailEnabled,
        notificationWhatsappEnabled:
          args.notificationWhatsappEnabled ?? mahasiswa.notificationWhatsappEnabled,
      });

      return await ctx.db.get(mahasiswa._id);
    }

    if (actor.role === "dosen") {
      const dosen = await ctx.db
        .query("dosen")
        .withIndex("by_user", (q) => q.eq("userId", actor._id))
        .unique();

      if (!dosen) throw new Error("Lecturer profile not found");

      await ctx.db.patch(dosen._id, {
        name: args.name,
        email,
      });

      return await ctx.db.get(dosen._id);
    }

    return await ctx.db.get(actor._id);
  },
});
