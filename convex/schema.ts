import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import {
  bookingStatus,
  conflictType,
  digitalStampStatus,
  finalLogbookStatus,
  locationType,
  scheduleDay,
  userRole,
} from "./lib/validators";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    passwordHash: v.string(),
    role: userRole,
    avatarUrl: v.optional(v.string()),
    isActive: v.boolean(),
    lastLoginAt: v.optional(v.number()),
  })
    .index("by_email", ["email"])
    .index("by_role", ["role"]),

  mahasiswa: defineTable({
    userId: v.id("users"),
    nim: v.string(),
    name: v.string(),
    email: v.string(),
    major: v.string(),
    semester: v.number(),
    thesisTitle: v.optional(v.string()),
    thesisStatus: v.optional(v.string()),
    progress: v.number(),
    currentAdvisorId: v.optional(v.id("dosen")),
    phoneNumber: v.optional(v.string()),
    notificationEmailEnabled: v.boolean(),
    notificationWhatsappEnabled: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_nim", ["nim"])
    .index("by_current_advisor", ["currentAdvisorId"]),

  dosen: defineTable({
    userId: v.id("users"),
    nidn: v.string(),
    name: v.string(),
    email: v.string(),
    initial: v.string(),
    specialization: v.string(),
    department: v.optional(v.string()),
    maxQuotaPerDay: v.number(),
    maxQuotaPerWeek: v.optional(v.number()),
    colorToken: v.optional(v.string()),
    isAvailable: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_nidn", ["nidn"])
    .index("by_specialization", ["specialization"]),

  admins: defineTable({
    userId: v.id("users"),
    staffCode: v.string(),
    name: v.string(),
    email: v.string(),
    department: v.optional(v.string()),
    permissions: v.array(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_staff_code", ["staffCode"]),

  schedules: defineTable({
    lecturerId: v.id("dosen"),
    day: scheduleDay,
    startTime: v.string(),
    endTime: v.string(),
    timezone: v.string(),
    locationType,
    locationDetail: v.optional(v.string()),
    isAvailable: v.boolean(),
    quotaLimit: v.number(),
    currentQuotaUsed: v.number(),
    effectiveFrom: v.optional(v.number()),
    effectiveUntil: v.optional(v.number()),
  })
    .index("by_lecturer", ["lecturerId"])
    .index("by_lecturer_day", ["lecturerId", "day"])
    .index("by_lecturer_available", ["lecturerId", "isAvailable"]),

  bookings: defineTable({
    studentId: v.id("mahasiswa"),
    lecturerId: v.id("dosen"),
    scheduleId: v.id("schedules"),
    topic: v.string(),
    thesisStatus: v.string(),
    catatan: v.optional(v.string()),
    catatanDosen: v.optional(v.string()),
    status: bookingStatus,
    priorityScore: v.number(),
    bookingTime: v.number(),
    location: v.optional(v.string()),
    hasConflict: v.boolean(),
    conflictType: v.optional(conflictType),
    conflictMessage: v.optional(v.string()),
    submittedAt: v.number(),
    reviewedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
    cancelledAt: v.optional(v.number()),
  })
    .index("by_student", ["studentId"])
    .index("by_student_status", ["studentId", "status"])
    .index("by_lecturer", ["lecturerId"])
    .index("by_lecturer_status", ["lecturerId", "status"])
    .index("by_schedule_status", ["scheduleId", "status"])
    .index("by_status", ["status"]),

  logbook: defineTable({
    bookingId: v.id("bookings"),
    studentId: v.id("mahasiswa"),
    lecturerId: v.id("dosen"),
    scheduleId: v.optional(v.id("schedules")),
    finalStatus: finalLogbookStatus,
    sessionDate: v.number(),
    topic: v.string(),
    thesisStatus: v.string(),
    studentNote: v.optional(v.string()),
    lecturerFeedback: v.optional(v.string()),
    digitalStampStatus,
    validatedBy: v.optional(v.id("dosen")),
    validatedAt: v.optional(v.number()),
    documentNumber: v.optional(v.string()),
    exportedPdfAt: v.optional(v.number()),
  })
    .index("by_booking", ["bookingId"])
    .index("by_student", ["studentId"])
    .index("by_lecturer", ["lecturerId"])
    .index("by_final_status", ["finalStatus"]),
});

