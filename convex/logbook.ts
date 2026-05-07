import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listByStudent = query({
  args: {
    studentId: v.id("mahasiswa"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("logbook")
      .withIndex("by_student", (q) => q.eq("studentId", args.studentId))
      .order("desc")
      .collect();
  },
});

export const listByLecturer = query({
  args: {
    lecturerId: v.id("dosen"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("logbook")
      .withIndex("by_lecturer", (q) => q.eq("lecturerId", args.lecturerId))
      .order("desc")
      .collect();
  },
});

export const markExportedPdf = mutation({
  args: {
    logbookId: v.id("logbook"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.logbookId, { exportedPdfAt: Date.now() });
    return await ctx.db.get(args.logbookId);
  },
});

