import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export const BOOKING_STATUSES = [
  "Menunggu Konfirmasi",
  "Disetujui",
  "Ditolak",
  "Selesai",
  "Dibatalkan",
];

const AppContext = createContext(null);

const STORAGE_USER_ID = "convexUserId";

const normalizeUser = (user) =>
  user
    ? {
        ...user,
        id: user._id,
        avatar_url: user.avatarUrl,
        is_active: user.isActive,
        last_login_at: user.lastLoginAt,
      }
    : null;

const normalizeStudent = (student, override = {}) =>
  student
    ? {
        ...student,
        ...override,
        id: student._id,
        user_id: student.userId,
        thesis_title: student.thesisTitle,
        thesis_status: student.thesisStatus,
        current_advisor_id: student.currentAdvisorId,
        phone_number: student.phoneNumber,
        notification_email_enabled:
          override.notification_email_enabled ?? student.notificationEmailEnabled,
        notification_whatsapp_enabled:
          override.notification_whatsapp_enabled ?? student.notificationWhatsappEnabled,
      }
    : null;

const normalizeLecturer = (lecturer, override = {}) =>
  lecturer
    ? {
        ...lecturer,
        ...override,
        id: lecturer._id,
        user_id: lecturer.userId,
        inisial: lecturer.initial,
        initial: lecturer.initial,
        color: lecturer.colorToken || "bg-[#405a5c]",
        color_token: lecturer.colorToken,
        max_quota_per_day: lecturer.maxQuotaPerDay,
        max_quota_per_week: lecturer.maxQuotaPerWeek,
        is_available: lecturer.isAvailable,
      }
    : null;

const normalizeSchedule = (schedule) =>
  schedule
    ? {
        ...schedule,
        id: schedule._id,
        lecturer_id: schedule.lecturerId,
        start_time: schedule.startTime,
        end_time: schedule.endTime,
        location_type: schedule.locationType,
        location_detail: schedule.locationDetail,
        quota_limit: schedule.quotaLimit,
        current_quota_used: schedule.currentQuotaUsed,
        schedule_is_active: schedule.isAvailable,
        is_full: schedule.currentQuotaUsed >= schedule.quotaLimit,
        is_available:
          schedule.isAvailable && schedule.currentQuotaUsed < schedule.quotaLimit,
      }
    : null;

const normalizeBooking = (booking) =>
  booking
    ? {
        ...booking,
        id: booking._id,
        student_id: booking.studentId,
        lecturer_id: booking.lecturerId,
        schedule_id: booking.scheduleId,
        thesis_status: booking.thesisStatus,
        catatan_dosen: booking.catatanDosen,
        catatanDosen: booking.catatanDosen,
        priority_score: booking.priorityScore,
        booking_time: booking.bookingTime,
        has_conflict: booking.hasConflict,
        conflict_type: booking.conflictType,
        conflict_message: booking.conflictMessage,
        submitted_at: booking.submittedAt,
        reviewed_at: booking.reviewedAt,
        completed_at: booking.completedAt,
        cancelled_at: booking.cancelledAt,
      }
    : null;

const toClock = (value) => String(value || "").slice(0, 5);

export function AppProvider({ children }) {
  const [sessionUserId, setSessionUserId] = useState(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(STORAGE_USER_ID);
  });
  const [profileOverrides, setProfileOverrides] = useState({});

  const seedDemoData = useMutation(api.seed.seedDemoData);
  const loginDemo = useMutation(api.auth.loginDemo);
  const createBooking = useMutation(api.bookings.create);
  const updateStatus = useMutation(api.bookings.updateStatus);
  const updateLecturerSchedules = useMutation(api.schedules.updateForLecturer);
  const updateProfileMutation = useMutation(api.profiles.updateCurrentProfile);

  const me = useQuery(
    api.auth.meByUserId,
    sessionUserId ? { userId: sessionUserId } : "skip"
  );
  const usersRaw = useQuery(api.catalog.listUsers, {});
  const studentsRaw = useQuery(api.catalog.listStudents, {});
  const lecturersRaw = useQuery(api.catalog.listLecturers, {});
  const schedulesRaw = useQuery(api.schedules.list, {});
  const bookingsRaw = useQuery(
    api.bookings.listForActor,
    sessionUserId ? { actorUserId: sessionUserId } : "skip"
  );

  useEffect(() => {
    if (sessionUserId && me === null) {
      localStorage.removeItem(STORAGE_USER_ID);
      localStorage.removeItem("token");
      setSessionUserId(null);
    }
  }, [me, sessionUserId]);

  const users = useMemo(() => (usersRaw || []).map(normalizeUser), [usersRaw]);

  const students = useMemo(
    () =>
      (studentsRaw || []).map((student) =>
        normalizeStudent(student, profileOverrides[student._id])
      ),
    [profileOverrides, studentsRaw]
  );

  const lecturers = useMemo(
    () =>
      (lecturersRaw || []).map((lecturer) =>
        normalizeLecturer(lecturer, profileOverrides[lecturer._id])
      ),
    [lecturersRaw, profileOverrides]
  );

  const schedules = useMemo(
    () => (schedulesRaw || []).map(normalizeSchedule),
    [schedulesRaw]
  );

  const bookings = useMemo(
    () => (bookingsRaw || []).map(normalizeBooking),
    [bookingsRaw]
  );

  const currentUser = useMemo(
    () =>
      me?.mahasiswa
        ? normalizeStudent(me.mahasiswa, profileOverrides[me.mahasiswa._id])
        : null,
    [me, profileOverrides]
  );

  const currentDosen = useMemo(
    () =>
      me?.dosen ? normalizeLecturer(me.dosen, profileOverrides[me.dosen._id]) : null,
    [me, profileOverrides]
  );

  const currentAuthUser = useMemo(() => normalizeUser(me?.user), [me]);
  const isAuthenticated = Boolean(sessionUserId && currentAuthUser);
  const loading =
    Boolean(sessionUserId) &&
    (me === undefined ||
      usersRaw === undefined ||
      studentsRaw === undefined ||
      lecturersRaw === undefined ||
      schedulesRaw === undefined ||
      bookingsRaw === undefined);

  const login = async ({ email, password, expectedRole }) => {
    await seedDemoData();
    const result = await loginDemo({ email, password });

    if (expectedRole && result.user.role !== expectedRole) {
      throw new Error(`Akun ini terdaftar sebagai ${result.user.role}.`);
    }

    localStorage.setItem(STORAGE_USER_ID, result.user._id);
    localStorage.removeItem("token");
    setSessionUserId(result.user._id);
    return result;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_USER_ID);
    localStorage.removeItem("token");
    setSessionUserId(null);
    setProfileOverrides({});
  };

  const addBooking = async ({
    student_id = currentUser?.id,
    lecturer_id,
    schedule_id,
    topic,
    thesis_status,
    catatan,
  }) => {
    if (!sessionUserId || !student_id) {
      throw new Error("Sesi mahasiswa tidak ditemukan. Silakan login ulang.");
    }

    const created = await createBooking({
      actorUserId: sessionUserId,
      lecturerId: lecturer_id,
      scheduleId: schedule_id,
      topic,
      thesisStatus: thesis_status,
      catatan: catatan || "Tidak ada catatan tambahan.",
    });

    return normalizeBooking(created);
  };

  const updateBookingStatus = async (bookingId, status, updates = {}) => {
    if (!sessionUserId) {
      throw new Error("Sesi pengguna tidak ditemukan. Silakan login ulang.");
    }
    if (!BOOKING_STATUSES.includes(status)) {
      throw new Error(`Status booking tidak valid: ${status}`);
    }

    const updated = await updateStatus({
      actorUserId: sessionUserId,
      bookingId,
      status,
      catatanDosen: updates.catatanDosen || updates.catatan_dosen || "",
      location: updates.location,
    });

    return normalizeBooking(updated);
  };

  const updateSchedules = async (newSchedules) => {
    if (!sessionUserId) {
      throw new Error("Sesi dosen tidak ditemukan. Silakan login ulang.");
    }

    return await updateLecturerSchedules({
      actorUserId: sessionUserId,
      schedules: newSchedules.map((schedule) => ({
        day: schedule.day,
        startTime: toClock(schedule.start_time || schedule.startTime),
        endTime: toClock(schedule.end_time || schedule.endTime),
        timezone: schedule.timezone || "Asia/Makassar",
        locationType: schedule.location_type || schedule.locationType || "Online",
        locationDetail:
          schedule.location_detail || schedule.locationDetail || "Google Meet",
        isAvailable: schedule.is_available ?? schedule.isAvailable ?? true,
        quotaLimit: schedule.quota_limit || schedule.quotaLimit || 1,
      })),
    });
  };

  const updateCurrentProfile = async (updates, role = "mahasiswa") => {
    if (!sessionUserId) {
      throw new Error("Sesi pengguna tidak ditemukan. Silakan login ulang.");
    }

    const targetProfile = role === "dosen" ? currentDosen : currentUser;
    if (!targetProfile) {
      throw new Error("Profil pengguna tidak ditemukan.");
    }

    setProfileOverrides((prev) => ({
      ...prev,
      [targetProfile.id]: {
        ...prev[targetProfile.id],
        ...updates,
      },
    }));

    await updateProfileMutation({
      actorUserId: sessionUserId,
      name: updates.name ?? targetProfile.name,
      email: updates.email ?? targetProfile.email,
      notificationEmailEnabled: updates.notificationEmailEnabled,
      notificationWhatsappEnabled: updates.notificationWhatsappEnabled,
    });
  };

  const value = useMemo(
    () => ({
      users,
      students,
      lecturers,
      schedules,
      bookings,
      currentUser,
      currentDosen,
      currentAuthUser,
      isAuthenticated,
      login,
      logout,
      addBooking,
      updateBookingStatus,
      updateSchedules,
      updateCurrentProfile,
    }),
    [
      sessionUserId,
      users,
      students,
      lecturers,
      schedules,
      bookings,
      currentUser,
      currentDosen,
      currentAuthUser,
      isAuthenticated,
    ]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f0efe6]">
        <div className="text-xl text-[#405a5c] font-semibold">Memuat Data Convex...</div>
      </div>
    );
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext harus digunakan di dalam AppProvider");
  }

  return context;
}
