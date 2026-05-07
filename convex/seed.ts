import { mutation } from "./_generated/server";

export const seedDemoData = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", "s105012024@student.unklab.ac.id"))
      .unique();

    if (existing) {
      return { message: "Demo data already exists" };
    }

    const ariellyaUserId = await ctx.db.insert("users", {
      name: "Ariellya Putri",
      email: "s105012024@student.unklab.ac.id",
      passwordHash: "hashdummy123",
      role: "mahasiswa",
      isActive: true,
    });
    const karenUserId = await ctx.db.insert("users", {
      name: "Karen Putri Wendry",
      email: "s105012025@student.unklab.ac.id",
      passwordHash: "hashdummy123",
      role: "mahasiswa",
      isActive: true,
    });
    const budiUserId = await ctx.db.insert("users", {
      name: "Dr. Ir. Budi Santoso, M.Kom.",
      email: "budi.santoso@unklab.ac.id",
      passwordHash: "hashdummy123",
      role: "dosen",
      isActive: true,
    });
    const injilioUserId = await ctx.db.insert("users", {
      name: "Prof. Injilio Orah",
      email: "injilio@unklab.ac.id",
      passwordHash: "hashdummy123",
      role: "dosen",
      isActive: true,
    });

    const budiId = await ctx.db.insert("dosen", {
      userId: budiUserId,
      nidn: "11111111",
      name: "Dr. Ir. Budi Santoso, M.Kom.",
      email: "budi.santoso@unklab.ac.id",
      initial: "B",
      specialization: "Kecerdasan Buatan",
      department: "Informatika",
      maxQuotaPerDay: 5,
      colorToken: "bg-[#405a5c]",
      isAvailable: true,
    });
    const injilioId = await ctx.db.insert("dosen", {
      userId: injilioUserId,
      nidn: "22222222",
      name: "Prof. Injilio Orah",
      email: "injilio@unklab.ac.id",
      initial: "I",
      specialization: "AI Ethics",
      department: "Informatika",
      maxQuotaPerDay: 5,
      colorToken: "bg-[#5f7e7b]",
      isAvailable: true,
    });

    await ctx.db.insert("mahasiswa", {
      userId: ariellyaUserId,
      nim: "s105012024",
      name: "Ariellya Putri",
      email: "s105012024@student.unklab.ac.id",
      major: "Informatika",
      semester: 8,
      progress: 42,
      currentAdvisorId: budiId,
      notificationEmailEnabled: true,
      notificationWhatsappEnabled: false,
    });
    await ctx.db.insert("mahasiswa", {
      userId: karenUserId,
      nim: "s105012025",
      name: "Karen Putri Wendry",
      email: "s105012025@student.unklab.ac.id",
      major: "Informatika",
      semester: 8,
      progress: 80,
      currentAdvisorId: budiId,
      notificationEmailEnabled: true,
      notificationWhatsappEnabled: false,
    });

    await ctx.db.insert("schedules", {
      lecturerId: budiId,
      day: "Senin",
      startTime: "10:00",
      endTime: "12:00",
      timezone: "Asia/Makassar",
      locationType: "Online",
      locationDetail: "Google Meet",
      isAvailable: true,
      quotaLimit: 1,
      currentQuotaUsed: 0,
    });
    await ctx.db.insert("schedules", {
      lecturerId: budiId,
      day: "Kamis",
      startTime: "14:00",
      endTime: "16:00",
      timezone: "Asia/Makassar",
      locationType: "Offline",
      locationDetail: "Ruang Dosen 1",
      isAvailable: true,
      quotaLimit: 1,
      currentQuotaUsed: 0,
    });
    await ctx.db.insert("schedules", {
      lecturerId: injilioId,
      day: "Rabu",
      startTime: "09:00",
      endTime: "11:00",
      timezone: "Asia/Makassar",
      locationType: "Online",
      locationDetail: "Zoom",
      isAvailable: true,
      quotaLimit: 1,
      currentQuotaUsed: 0,
    });

    return { message: "Demo data seeded successfully" };
  },
});

