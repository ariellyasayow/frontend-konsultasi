import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { bookingStatus, thesisStage } from "./lib/validators";

const activeStatuses = ["Menunggu Konfirmasi", "Disetujui"] as const;

function calculatePriorityScore(student: { semester: number; progress: number }, thesisStatus: string) {
  const baseByStage: Record<string, number> = {
    "Tahap Proposal": 70,
    "Validasi Instrumen": 84,
    "Finalisasi Laporan": 92,
    "Tinjauan Pustaka": 62,
    "Butuh Tindakan": 96,
  };

  const base = baseByStage[thesisStatus] ?? 65;
  const semesterBoost = Math.max(0, student.semester - 7) * 4;
  const progressBoost = student.progress < 50 ? 6 : 0;

  return Math.min(100, base + semesterBoost + progressBoost);
}

function buildBookingTime(day: string, startTime: string) {
  const dayIndex: Record<string, number> = {
    Minggu: 0,
    Senin: 1,
    Selasa: 2,
    Rabu: 3,
    Kamis: 4,
    Jumat: 5,
    Sabtu: 6,
  };

  const targetDay = dayIndex[day] ?? new Date().getDay();
  const date = new Date();
  const diff = (targetDay + 7 - date.getDay()) % 7 || 7;
  date.setDate(date.getDate() + diff);

  const [hour, minute] = startTime.split(":").map(Number);
  date.setHours(hour || 0, minute || 0, 0, 0);

  return date.getTime();
}

async function getActorProfile(ctx: any, actorUserId: any) {
  const user = await ctx.db.get(actorUserId);
  if (!user || !user.isActive) {
    throw new Error("User is not active or does not exist");
  }

  if (user.role === "mahasiswa") {
    const mahasiswa = await ctx.db
      .query("mahasiswa")
      .withIndex("by_user", (q: any) => q.eq("userId", user._id))
      .unique();
    return { user, mahasiswa, dosen: null };
  }

  if (user.role === "dosen") {
    const dosen = await ctx.db
      .query("dosen")
      .withIndex("by_user", (q: any) => q.eq("userId", user._id))
      .unique();
    return { user, mahasiswa: null, dosen };
  }

  return { user, mahasiswa: null, dosen: null };
}

async function getActiveBookingCount(ctx: any, scheduleId: any) {
  const counts = await Promise.all(
    activeStatuses.map((status) =>
      ctx.db
        .query("bookings")
        .withIndex("by_schedule_status", (q: any) =>
          q.eq("scheduleId", scheduleId).eq("status", status),
        )
        .collect(),
    ),
  );

  return counts.reduce((total, rows) => total + rows.length, 0);
}

async function recalculateScheduleQuota(ctx: any, scheduleId: any) {
  const activeCount = await getActiveBookingCount(ctx, scheduleId);
  await ctx.db.patch(scheduleId, { currentQuotaUsed: activeCount });
}

function canTransition(currentStatus: string, nextStatus: string, role: string) {
  if (currentStatus === nextStatus) return true;

  if (role === "mahasiswa") {
    return currentStatus === "Menunggu Konfirmasi" && nextStatus === "Dibatalkan";
  }

  if (role !== "dosen" && role !== "admin") return false;

  const allowed: Record<string, string[]> = {
    "Menunggu Konfirmasi": ["Disetujui", "Ditolak", "Dibatalkan"],
    Disetujui: ["Selesai"],
  };

  return allowed[currentStatus]?.includes(nextStatus) ?? false;
}

async function ensureLogbook(ctx: any, booking: any) {
  if (booking.status !== "Selesai" && booking.status !== "Ditolak") return;

  const existing = await ctx.db
    .query("logbook")
    .withIndex("by_booking", (q: any) => q.eq("bookingId", booking._id))
    .unique();

  const values = {
    bookingId: booking._id,
    studentId: booking.studentId,
    lecturerId: booking.lecturerId,
    scheduleId: booking.scheduleId,
    finalStatus: booking.status,
    sessionDate: booking.bookingTime,
    topic: booking.topic,
    thesisStatus: booking.thesisStatus,
    studentNote: booking.catatan,
    lecturerFeedback: booking.catatanDosen,
    digitalStampStatus:
      booking.status === "Selesai" ? "Tervalidasi Digital" : "Tidak Tervalidasi",
    validatedBy: booking.status === "Selesai" ? booking.lecturerId : undefined,
    validatedAt: booking.status === "Selesai" ? Date.now() : undefined,
    documentNumber: `LK-${booking._id.slice(-6).toUpperCase()}`,
  };

  if (existing) {
    await ctx.db.patch(existing._id, values);
    return;
  }

  await ctx.db.insert("logbook", values);
}

export const listForActor = query({
  args: {
    actorUserId: v.id("users"),
    status: v.optional(bookingStatus),
  },
  handler: async (ctx, args) => {
    const actor = await getActorProfile(ctx, args.actorUserId);

    if (actor.user.role === "mahasiswa") {
      if (!actor.mahasiswa) throw new Error("Student profile not found");
      if (args.status) {
        return await ctx.db
          .query("bookings")
          .withIndex("by_student_status", (q: any) =>
            q.eq("studentId", actor.mahasiswa._id).eq("status", args.status),
          )
          .order("desc")
          .collect();
      }
      return await ctx.db
        .query("bookings")
        .withIndex("by_student", (q: any) => q.eq("studentId", actor.mahasiswa._id))
        .order("desc")
        .collect();
    }

    if (actor.user.role === "dosen") {
      if (!actor.dosen) throw new Error("Lecturer profile not found");
      if (args.status) {
        return await ctx.db
          .query("bookings")
          .withIndex("by_lecturer_status", (q: any) =>
            q.eq("lecturerId", actor.dosen._id).eq("status", args.status),
          )
          .order("desc")
          .collect();
      }
      return await ctx.db
        .query("bookings")
        .withIndex("by_lecturer", (q: any) => q.eq("lecturerId", actor.dosen._id))
        .order("desc")
        .collect();
    }

    return await ctx.db.query("bookings").order("desc").collect();
  },
});

export const create = mutation({
  args: {
    actorUserId: v.id("users"),
    lecturerId: v.id("dosen"),
    scheduleId: v.id("schedules"),
    topic: v.string(),
    thesisStatus: thesisStage,
    catatan: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const actor = await getActorProfile(ctx, args.actorUserId);
    if (actor.user.role !== "mahasiswa" || !actor.mahasiswa) {
      throw new Error("Only students can create bookings");
    }

    const lecturer = await ctx.db.get(args.lecturerId);
    if (!lecturer || !lecturer.isAvailable) {
      throw new Error("Lecturer is not available");
    }

    const schedule = await ctx.db.get(args.scheduleId);
    if (!schedule || schedule.lecturerId !== args.lecturerId) {
      throw new Error("Schedule does not belong to selected lecturer");
    }
    if (!schedule.isAvailable) {
      throw new Error("Selected schedule is not available");
    }

    const activeCount = await getActiveBookingCount(ctx, schedule._id);
    if (activeCount >= schedule.quotaLimit) {
      throw new Error("Selected schedule quota is already full");
    }

    const hasConflict = schedule.day === "Senin" || schedule.day === "Kamis";
    const bookingId = await ctx.db.insert("bookings", {
      studentId: actor.mahasiswa._id,
      lecturerId: lecturer._id,
      scheduleId: schedule._id,
      topic: args.topic,
      thesisStatus: args.thesisStatus,
      catatan: args.catatan,
      catatanDosen: "",
      status: "Menunggu Konfirmasi",
      priorityScore: calculatePriorityScore(actor.mahasiswa, args.thesisStatus),
      bookingTime: buildBookingTime(schedule.day, schedule.startTime),
      location: schedule.locationDetail ?? "Google Meet",
      hasConflict,
      conflictType: hasConflict ? "Transition Risk" : undefined,
      conflictMessage: hasConflict
        ? "Jadwal ini hanya berjarak 15 menit dari kelas mahasiswa."
        : undefined,
      submittedAt: Date.now(),
    });

    await recalculateScheduleQuota(ctx, schedule._id);
    return await ctx.db.get(bookingId);
  },
});

export const updateStatus = mutation({
  args: {
    actorUserId: v.id("users"),
    bookingId: v.id("bookings"),
    status: bookingStatus,
    catatanDosen: v.optional(v.string()),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const actor = await getActorProfile(ctx, args.actorUserId);
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) throw new Error("Booking not found");

    if (!canTransition(booking.status, args.status, actor.user.role)) {
      throw new Error("Invalid status transition for this role");
    }

    if (actor.user.role === "mahasiswa") {
      if (!actor.mahasiswa || booking.studentId !== actor.mahasiswa._id) {
        throw new Error("You can only update your own booking");
      }
    }

    if (actor.user.role === "dosen") {
      if (!actor.dosen || booking.lecturerId !== actor.dosen._id) {
        throw new Error("You can only update bookings assigned to you");
      }
    }

    const updates: Record<string, unknown> = {
      status: args.status,
    };

    if (args.catatanDosen !== undefined) updates.catatanDosen = args.catatanDosen;
    if (args.location !== undefined) updates.location = args.location;
    if (args.status === "Disetujui" || args.status === "Ditolak") {
      updates.reviewedAt = Date.now();
    }
    if (args.status === "Selesai") updates.completedAt = Date.now();
    if (args.status === "Dibatalkan") updates.cancelledAt = Date.now();

    if (args.status === "Ditolak") {
      updates.conflictMessage =
        "Jadwal penuh. Silakan coba ajukan ulang ke dosen atau slot lain.";
    }

    await ctx.db.patch(booking._id, updates);
    await recalculateScheduleQuota(ctx, booking.scheduleId);

    const updatedBooking = await ctx.db.get(booking._id);
    if (!updatedBooking) {
      throw new Error("Booking gagal dimuat setelah diperbarui.");
    }

    await ensureLogbook(ctx, updatedBooking);
    return updatedBooking;
  },
});
