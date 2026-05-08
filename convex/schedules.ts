import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { locationType, scheduleDay } from "./lib/validators";

async function getActorProfile(ctx: any, actorUserId: any) {
  const user = await ctx.db.get(actorUserId);
  if (!user || !user.isActive) {
    throw new Error("User is not active or does not exist");
  }

  if (user.role === "dosen") {
    const dosen = await ctx.db
      .query("dosen")
      .withIndex("by_user", (q: any) => q.eq("userId", user._id))
      .unique();
    return { user, dosen };
  }

  return { user, dosen: null };
}

export const list = query({
  args: {
    actorUserId: v.optional(v.id("users")),
    lecturerId: v.optional(v.id("dosen")),
  },
  handler: async (ctx, args) => {
    const lecturerIdFilter = args.lecturerId;

    if (lecturerIdFilter) {
      return await ctx.db
        .query("schedules")
        .withIndex("by_lecturer", (q) => q.eq("lecturerId", lecturerIdFilter))
        .collect();
    }

    if (args.actorUserId) {
      const actor = await getActorProfile(ctx, args.actorUserId);
      if (actor.user.role === "dosen") {
        if (!actor.dosen) throw new Error("Lecturer profile not found");
        return await ctx.db
          .query("schedules")
          .withIndex("by_lecturer", (q) => q.eq("lecturerId", actor.dosen._id))
          .collect();
      }
    }

    const schedules = await ctx.db.query("schedules").collect();
    const visibleSchedules = [];

    for (const schedule of schedules) {
      const lecturer = await ctx.db.get(schedule.lecturerId);
      if (!lecturer?.isAvailable) continue;

      const user = await ctx.db.get(lecturer.userId);
      if (user?.isActive) {
        visibleSchedules.push(schedule);
      }
    }

    return visibleSchedules;
  },
});

export const updateForLecturer = mutation({
  args: {
    actorUserId: v.id("users"),
    lecturerId: v.optional(v.id("dosen")),
    schedules: v.array(
      v.object({
        day: scheduleDay,
        startTime: v.string(),
        endTime: v.string(),
        timezone: v.optional(v.string()),
        locationType,
        locationDetail: v.optional(v.string()),
        isAvailable: v.optional(v.boolean()),
        quotaLimit: v.optional(v.number()),
      }),
    ),
  },
  handler: async (ctx, args) => {
    const actor = await getActorProfile(ctx, args.actorUserId);
    let lecturerId = args.lecturerId;

    if (actor.user.role === "dosen") {
      if (!actor.dosen) throw new Error("Lecturer profile not found");
      lecturerId = actor.dosen._id;
    } else if (actor.user.role !== "admin") {
      throw new Error("Only lecturers can update schedules");
    }

    if (!lecturerId) {
      throw new Error("lecturerId is required for admin schedule updates");
    }

    const resolvedLecturerId = lecturerId;

    const oldSchedules = await ctx.db
      .query("schedules")
      .withIndex("by_lecturer", (q) => q.eq("lecturerId", resolvedLecturerId))
      .collect();

    for (const schedule of oldSchedules) {
      await ctx.db.patch(schedule._id, { isAvailable: false });
    }

    const inserted = [];
    for (const schedule of args.schedules) {
      const id = await ctx.db.insert("schedules", {
        lecturerId: resolvedLecturerId,
        day: schedule.day,
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        timezone: schedule.timezone ?? "Asia/Makassar",
        locationType: schedule.locationType,
        locationDetail: schedule.locationDetail,
        isAvailable: schedule.isAvailable ?? true,
        quotaLimit: schedule.quotaLimit ?? 1,
        currentQuotaUsed: 0,
      });
      inserted.push(id);
    }

    return { message: "Schedules updated successfully", inserted };
  },
});

