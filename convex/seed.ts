import { mutation } from "./_generated/server";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

async function usersByEmail(ctx: any, email: string) {
  return await ctx.db
    .query("users")
    .withIndex("by_email", (q: any) => q.eq("email", normalizeEmail(email)))
    .collect();
}

async function archiveDuplicateUser(ctx: any, user: any) {
  await ctx.db.patch(user._id, {
    email: `archived-${user._id}@local.invalid`,
    isActive: false,
  });
}

async function ensureUser(
  ctx: any,
  input: {
    name: string;
    email: string;
    aliases?: string[];
    role: "mahasiswa" | "dosen" | "admin";
  },
) {
  const email = normalizeEmail(input.email);
  const aliases = (input.aliases || []).map(normalizeEmail);
  const preferredMatches = await usersByEmail(ctx, email);

  const aliasMatches = [];
  for (const alias of aliases) {
    const rows = await usersByEmail(ctx, alias);
    aliasMatches.push(...rows);
  }

  const candidates = [...preferredMatches, ...aliasMatches].filter(
    (user, index, rows) => rows.findIndex((item) => item._id === user._id) === index,
  );
  const selected = preferredMatches[0] || aliasMatches[0];

  if (!selected) {
    return await ctx.db.insert("users", {
      name: input.name,
      email,
      passwordHash: "hashdummy123",
      role: input.role,
      isActive: true,
    });
  }

  await ctx.db.patch(selected._id, {
    name: input.name,
    email,
    passwordHash: "hashdummy123",
    role: input.role,
    isActive: true,
  });

  for (const duplicate of candidates) {
    if (duplicate._id !== selected._id) {
      await archiveDuplicateUser(ctx, duplicate);
    }
  }

  return selected._id;
}

async function ensureLecturer(
  ctx: any,
  input: {
    userId: any;
    nidn: string;
    name: string;
    email: string;
    initial: string;
    specialization: string;
    colorToken: string;
  },
) {
  const existingByUser = await ctx.db
    .query("dosen")
    .withIndex("by_user", (q: any) => q.eq("userId", input.userId))
    .unique();

  if (existingByUser) {
    await ctx.db.patch(existingByUser._id, {
      nidn: input.nidn,
      name: input.name,
      email: normalizeEmail(input.email),
      initial: input.initial,
      specialization: input.specialization,
      department: "Informatika",
      maxQuotaPerDay: 5,
      colorToken: input.colorToken,
      isAvailable: true,
    });
    return existingByUser._id;
  }

  return await ctx.db.insert("dosen", {
    userId: input.userId,
    nidn: input.nidn,
    name: input.name,
    email: normalizeEmail(input.email),
    initial: input.initial,
    specialization: input.specialization,
    department: "Informatika",
    maxQuotaPerDay: 5,
    colorToken: input.colorToken,
    isAvailable: true,
  });
}

async function ensureStudent(
  ctx: any,
  input: {
    userId: any;
    nim: string;
    name: string;
    email: string;
    semester: number;
    progress: number;
    currentAdvisorId: any;
  },
) {
  const existingByUser = await ctx.db
    .query("mahasiswa")
    .withIndex("by_user", (q: any) => q.eq("userId", input.userId))
    .unique();

  if (existingByUser) {
    await ctx.db.patch(existingByUser._id, {
      nim: input.nim,
      name: input.name,
      email: normalizeEmail(input.email),
      major: "Informatika",
      semester: input.semester,
      progress: input.progress,
      currentAdvisorId: input.currentAdvisorId,
      notificationEmailEnabled: true,
      notificationWhatsappEnabled: false,
    });
    return existingByUser._id;
  }

  return await ctx.db.insert("mahasiswa", {
    userId: input.userId,
    nim: input.nim,
    name: input.name,
    email: normalizeEmail(input.email),
    major: "Informatika",
    semester: input.semester,
    progress: input.progress,
    currentAdvisorId: input.currentAdvisorId,
    notificationEmailEnabled: true,
    notificationWhatsappEnabled: false,
  });
}

async function ensureAdmin(
  ctx: any,
  input: {
    userId: any;
    staffCode: string;
    name: string;
    email: string;
    department?: string;
  },
) {
  const existingByUser = await (ctx.db as any)
    .query("admins")
    .withIndex("by_user", (q: any) => q.eq("userId", input.userId))
    .unique();

  const values = {
    staffCode: input.staffCode,
    name: input.name,
    email: normalizeEmail(input.email),
    department: input.department ?? "Akademik",
    permissions: ["accounts:read", "accounts:create", "accounts:update"],
  };

  if (existingByUser) {
    await ctx.db.patch(existingByUser._id, values);
    return existingByUser._id;
  }

  return await (ctx.db as any).insert("admins", {
    userId: input.userId,
    ...values,
  });
}

async function ensureDefaultSchedules(
  ctx: any,
  lecturerId: any,
  schedules: Array<{
    day: "Senin" | "Selasa" | "Rabu" | "Kamis" | "Jumat" | "Sabtu" | "Minggu";
    startTime: string;
    endTime: string;
    locationType: "Online" | "Offline" | "Hybrid";
    locationDetail: string;
  }>,
) {
  const existingActiveSchedules = await ctx.db
    .query("schedules")
    .withIndex("by_lecturer", (q: any) => q.eq("lecturerId", lecturerId))
    .collect();

  if (existingActiveSchedules.some((schedule: any) => schedule.isAvailable)) {
    return;
  }

  for (const schedule of schedules) {
    await ctx.db.insert("schedules", {
      lecturerId,
      day: schedule.day,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      timezone: "Asia/Makassar",
      locationType: schedule.locationType,
      locationDetail: schedule.locationDetail,
      isAvailable: true,
      quotaLimit: 1,
      currentQuotaUsed: 0,
    });
  }
}

export const seedDemoData = mutation({
  args: {},
  handler: async (ctx) => {
    const budiUserId = await ensureUser(ctx, {
      name: "Dr. Ir. Budi Santoso, M.Kom.",
      email: "budi.santoso@unklab.ac.id",
      role: "dosen",
    });
    const injilioUserId = await ensureUser(ctx, {
      name: "Prof. Injilio Orah",
      email: "injilio@student.unklab.ac.id",
      aliases: ["injilio@unklab.ac.id"],
      role: "dosen",
    });
    const adminUserId = await ensureUser(ctx, {
      name: "Admin Akademik",
      email: "admin@unklab.ac.id",
      role: "admin",
    });

    const budiId = await ensureLecturer(ctx, {
      userId: budiUserId,
      nidn: "11111111",
      name: "Dr. Ir. Budi Santoso, M.Kom.",
      email: "budi.santoso@unklab.ac.id",
      initial: "B",
      specialization: "Kecerdasan Buatan",
      colorToken: "bg-[#405a5c]",
    });
    const injilioId = await ensureLecturer(ctx, {
      userId: injilioUserId,
      nidn: "22222222",
      name: "Prof. Injilio Orah",
      email: "injilio@student.unklab.ac.id",
      initial: "I",
      specialization: "AI Ethics",
      colorToken: "bg-[#5f7e7b]",
    });

    const ariellyaUserId = await ensureUser(ctx, {
      name: "Ariellya Putri Sayow",
      email: "s22310359@student.unklab.ac.id",
      aliases: ["s105012024@student.unklab.ac.id"],
      role: "mahasiswa",
    });
    const karenUserId = await ensureUser(ctx, {
      name: "Karen Putri Wendry",
      email: "s22310244@student.unklab.ac.id",
      aliases: ["s105012025@student.unklab.ac.id"],
      role: "mahasiswa",
    });

    await ensureStudent(ctx, {
      userId: ariellyaUserId,
      nim: "S22310359",
      name: "Ariellya Putri Sayow",
      email: "s22310359@student.unklab.ac.id",
      semester: 6,
      progress: 42,
      currentAdvisorId: budiId,
    });
    await ensureStudent(ctx, {
      userId: karenUserId,
      nim: "S22310244",
      name: "Karen Putri Wendry",
      email: "s22310360@student.unklab.ac.id",
      semester: 6,
      progress: 80,
      currentAdvisorId: budiId,
    });

    await ensureAdmin(ctx, {
      userId: adminUserId,
      staffCode: "ADM-001",
      name: "Admin Akademik",
      email: "admin@unklab.ac.id",
      department: "Fakultas Ilmu Komputer",
    });

    await ensureDefaultSchedules(ctx, budiId, [
      {
        day: "Senin",
        startTime: "10:00",
        endTime: "12:00",
        locationType: "Online",
        locationDetail: "Google Meet",
      },
      {
        day: "Kamis",
        startTime: "14:00",
        endTime: "16:00",
        locationType: "Offline",
        locationDetail: "Ruang Dosen 1",
      },
    ]);

    await ensureDefaultSchedules(ctx, injilioId, [
      {
        day: "Rabu",
        startTime: "09:00",
        endTime: "11:00",
        locationType: "Online",
        locationDetail: "Zoom",
      },
      {
        day: "Jumat",
        startTime: "15:45",
        endTime: "17:15",
        locationType: "Hybrid",
        locationDetail: "Ruang Dosen 2 / Google Meet",
      },
    ]);

    return {
      message: "Master akun akademik berhasil disinkronkan.",
      accounts: [
        "s22310359@student.unklab.ac.id",
        "s22310360@student.unklab.ac.id",
        "budi.santoso@unklab.ac.id",
        "injilio@student.unklab.ac.id",
        "admin@unklab.ac.id",
      ],
    };
  },
});
