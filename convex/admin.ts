import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { userRole } from "./lib/validators";

const DEFAULT_PASSWORD = "hashdummy123";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

async function requireAdmin(ctx: any, actorUserId: any) {
  const actor = await ctx.db.get(actorUserId);

  if (!actor || !actor.isActive || actor.role !== "admin") {
    throw new Error("Hanya admin aktif yang dapat mengelola akun.");
  }

  return actor;
}

async function getUserByEmail(ctx: any, email: string) {
  return await ctx.db
    .query("users")
    .withIndex("by_email", (q: any) => q.eq("email", normalizeEmail(email)))
    .unique();
}

async function getProfileForUser(ctx: any, user: any) {
  if (user.role === "mahasiswa") {
    return await ctx.db
      .query("mahasiswa")
      .withIndex("by_user", (q: any) => q.eq("userId", user._id))
      .unique();
  }

  if (user.role === "dosen") {
    return await ctx.db
      .query("dosen")
      .withIndex("by_user", (q: any) => q.eq("userId", user._id))
      .unique();
  }

  if (user.role === "admin") {
    return await (ctx.db as any)
      .query("admins")
      .withIndex("by_user", (q: any) => q.eq("userId", user._id))
      .unique();
  }

  return null;
}

export const listAccounts = query({
  args: {
    actorUserId: v.id("users"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.actorUserId);

    const users = await ctx.db.query("users").collect();
    const accounts = [];

    for (const user of users) {
      const profile = await getProfileForUser(ctx, user);
      accounts.push({ user, profile });
    }

    return accounts.sort((a, b) => {
      if (a.user.isActive !== b.user.isActive) return a.user.isActive ? -1 : 1;
      return a.user.name.localeCompare(b.user.name);
    });
  },
});

export const createAccount = mutation({
  args: {
    actorUserId: v.id("users"),
    role: userRole,
    name: v.string(),
    email: v.string(),
    password: v.optional(v.string()),
    mahasiswa: v.optional(
      v.object({
        nim: v.string(),
        major: v.string(),
        semester: v.number(),
        progress: v.optional(v.number()),
        thesisTitle: v.optional(v.string()),
        thesisStatus: v.optional(v.string()),
        currentAdvisorId: v.optional(v.id("dosen")),
        phoneNumber: v.optional(v.string()),
      }),
    ),
    dosen: v.optional(
      v.object({
        nidn: v.string(),
        initial: v.string(),
        specialization: v.string(),
        department: v.optional(v.string()),
        maxQuotaPerDay: v.optional(v.number()),
        maxQuotaPerWeek: v.optional(v.number()),
        colorToken: v.optional(v.string()),
      }),
    ),
    admin: v.optional(
      v.object({
        staffCode: v.string(),
        department: v.optional(v.string()),
      }),
    ),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.actorUserId);

    const email = normalizeEmail(args.email);
    const duplicate = await getUserByEmail(ctx, email);
    if (duplicate) {
      throw new Error("Email sudah digunakan oleh akun lain.");
    }

    if (args.role === "mahasiswa" && !args.mahasiswa) {
      throw new Error("Data mahasiswa wajib diisi.");
    }
    if (args.role === "dosen" && !args.dosen) {
      throw new Error("Data dosen wajib diisi.");
    }
    if (args.role === "admin" && !args.admin) {
      throw new Error("Data admin wajib diisi.");
    }

    const userId = await ctx.db.insert("users", {
      name: args.name.trim(),
      email,
      passwordHash: args.password?.trim() || DEFAULT_PASSWORD,
      role: args.role,
      isActive: true,
    });

    if (args.role === "mahasiswa" && args.mahasiswa) {
      await ctx.db.insert("mahasiswa", {
        userId,
        nim: args.mahasiswa.nim.trim(),
        name: args.name.trim(),
        email,
        major: args.mahasiswa.major.trim(),
        semester: args.mahasiswa.semester,
        thesisTitle: args.mahasiswa.thesisTitle,
        thesisStatus: args.mahasiswa.thesisStatus,
        progress: args.mahasiswa.progress ?? 0,
        currentAdvisorId: args.mahasiswa.currentAdvisorId,
        phoneNumber: args.mahasiswa.phoneNumber,
        notificationEmailEnabled: true,
        notificationWhatsappEnabled: false,
      });
    }

    if (args.role === "dosen" && args.dosen) {
      await ctx.db.insert("dosen", {
        userId,
        nidn: args.dosen.nidn.trim(),
        name: args.name.trim(),
        email,
        initial: args.dosen.initial.trim().slice(0, 3).toUpperCase(),
        specialization: args.dosen.specialization.trim(),
        department: args.dosen.department?.trim() || "Informatika",
        maxQuotaPerDay: args.dosen.maxQuotaPerDay ?? 5,
        maxQuotaPerWeek: args.dosen.maxQuotaPerWeek,
        colorToken: args.dosen.colorToken || "bg-[#405a5c]",
        isAvailable: true,
      });
    }

    if (args.role === "admin" && args.admin) {
      await (ctx.db as any).insert("admins", {
        userId,
        staffCode: args.admin.staffCode.trim(),
        name: args.name.trim(),
        email,
        department: args.admin.department?.trim() || "Akademik",
        permissions: ["accounts:read", "accounts:create", "accounts:update"],
      });
    }

    const user = await ctx.db.get(userId);
    const profile = user ? await getProfileForUser(ctx, user) : null;
    return { user, profile };
  },
});

export const setAccountActive = mutation({
  args: {
    actorUserId: v.id("users"),
    userId: v.id("users"),
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.actorUserId);

    if (args.actorUserId === args.userId && !args.isActive) {
      throw new Error("Admin tidak dapat menonaktifkan akun sendiri.");
    }

    const user = await ctx.db.get(args.userId);
    if (!user) throw new Error("Akun tidak ditemukan.");

    await ctx.db.patch(args.userId, { isActive: args.isActive });
    return await ctx.db.get(args.userId);
  },
});

export const resetPassword = mutation({
  args: {
    actorUserId: v.id("users"),
    userId: v.id("users"),
    newPassword: v.string(),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.actorUserId);

    if (args.newPassword.trim().length < 6) {
      throw new Error("Password baru minimal 6 karakter.");
    }

    const user = await ctx.db.get(args.userId);
    if (!user) throw new Error("Akun tidak ditemukan.");

    await ctx.db.patch(args.userId, {
      passwordHash: args.newPassword.trim(),
    });

    return { message: "Password akun berhasil direset." };
  },
});
