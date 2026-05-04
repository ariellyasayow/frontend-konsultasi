import React, { createContext, useContext, useMemo, useState } from "react";
import {
  currentUser as mockCurrentUser,
  dbBookings,
  dbLecturers,
  dbSchedules,
  dbStudents,
} from "../data/mockData";

export const BOOKING_STATUSES = [
  "Menunggu Konfirmasi",
  "Disetujui",
  "Ditolak",
  "Selesai",
  "Dibatalkan",
];

const AppContext = createContext(null);

const currentDosenSeed = {
  id: 1,
  user_id: 201,
  name: "Dr. Ir. Budi Santoso, M.Kom.",
  email: "budi.santoso@unklab.ac.id",
  role: "dosen",
};

const historySeed = [
  {
    id: 7,
    student_id: 1,
    lecturer_id: 1,
    schedule_id: 1,
    topic: "Review Bab 2 dan arah metodologi Game Edukasi 3D Waruga",
    thesis_status: "Tinjauan Pustaka",
    priority_score: 78,
    status: "Selesai",
    booking_time: "2026-03-18T10:00:00",
    catatan: "Mohon masukan untuk memperkuat landasan teori dan referensi utama.",
    catatanDosen: "Literatur sudah mengarah benar. Tambahkan pembanding game edukasi lokal dan rapikan variabel evaluasi.",
    location: "Google Meet",
  },
  {
    id: 8,
    student_id: 2,
    lecturer_id: 1,
    schedule_id: 2,
    topic: "Validasi awal instrumen penelitian AI dalam pembelajaran pemrograman",
    thesis_status: "Validasi Instrumen",
    priority_score: 88,
    status: "Selesai",
    booking_time: "2026-03-25T14:00:00",
    catatan: "Membutuhkan review indikator sebelum kuesioner dibagikan.",
    catatanDosen: "Instrumen layak dilanjutkan dengan revisi minor pada skala jawaban dan wording indikator.",
    location: "Ruang Dosen",
  },
  {
    id: 9,
    student_id: 1,
    lecturer_id: 2,
    schedule_id: 3,
    topic: "Diskusi jadwal pengujian kuesioner AI ethics",
    thesis_status: "Validasi Instrumen",
    priority_score: 68,
    status: "Ditolak",
    booking_time: "2026-04-04T09:00:00",
    catatan: "Saya ingin meminta waktu bimbingan untuk mengecek ulang format kuesioner.",
    catatanDosen: "Jadwal bentrok dengan rapat prodi. Silakan ajukan ulang pada slot minggu berikutnya.",
    location: "Google Meet",
  },
];

const initialBookings = [
  ...dbBookings.map((booking) => ({
    ...booking,
    schedule_id: booking.schedule_id || null,
    catatanDosen: booking.catatanDosen || "",
    location: booking.location || "Google Meet",
  })),
  ...historySeed,
];

const usersSeed = [
  {
    id: mockCurrentUser.user_id,
    student_id: mockCurrentUser.id,
    name: mockCurrentUser.name,
    email: mockCurrentUser.email,
    role: "mahasiswa",
  },
  {
    id: currentDosenSeed.user_id,
    lecturer_id: currentDosenSeed.id,
    name: currentDosenSeed.name,
    email: currentDosenSeed.email,
    role: "dosen",
  },
];

const nextBookingId = (items) => Math.max(0, ...items.map((item) => Number(item.id))) + 1;

const formatBookingTimeFromSchedule = (schedule) => {
  if (!schedule) return new Date().toISOString();

  const dayIndex = {
    Minggu: 0,
    Senin: 1,
    Selasa: 2,
    Rabu: 3,
    Kamis: 4,
    Jumat: 5,
    Sabtu: 6,
  };

  const targetDay = dayIndex[schedule.day] ?? new Date().getDay();
  const date = new Date();
  const diff = (targetDay + 7 - date.getDay()) % 7 || 7;
  date.setDate(date.getDate() + diff);

  const [hour, minute] = schedule.start_time.split(":").map(Number);
  date.setHours(hour, minute, 0, 0);

  return date.toISOString();
};

const calculatePriorityScore = (student, thesisStatus) => {
  const baseByStage = {
    "Tahap Proposal": 70,
    "Validasi Instrumen": 84,
    "Finalisasi Laporan": 92,
    "Tinjauan Pustaka": 62,
    "Butuh Tindakan": 96,
  };

  const base = baseByStage[thesisStatus] || 65;
  const semesterBoost = Math.max(0, (student?.semester || 0) - 7) * 4;
  const progressBoost = (student?.progress || 0) < 50 ? 6 : 0;

  return Math.min(100, base + semesterBoost + progressBoost);
};

export function AppProvider({ children }) {
  const [users, setUsers] = useState(usersSeed);
  const [students, setStudents] = useState(dbStudents);
  const [lecturers, setLecturers] = useState(
    dbLecturers.map((lecturer) =>
      lecturer.id === currentDosenSeed.id
        ? { ...lecturer, ...currentDosenSeed, name: lecturer.name }
        : { ...lecturer, role: "dosen" }
    )
  );
  const [schedules] = useState(dbSchedules);
  const [bookings, setBookings] = useState(initialBookings);

  const currentUser = {
    ...mockCurrentUser,
    ...(students.find((student) => student.id === mockCurrentUser.id) || {}),
  };
  const currentDosen =
    { ...currentDosenSeed, ...(lecturers.find((lecturer) => lecturer.id === currentDosenSeed.id) || {}) };

  const addBooking = ({
    student_id = currentUser.id,
    lecturer_id,
    schedule_id,
    topic,
    thesis_status,
    catatan,
    booking_time,
  }) => {
    const student = students.find((item) => item.id === Number(student_id));
    const schedule = schedules.find((item) => item.id === Number(schedule_id));

    const booking = {
      id: nextBookingId(bookings),
      student_id: Number(student_id),
      lecturer_id: Number(lecturer_id),
      schedule_id: schedule ? schedule.id : null,
      topic,
      thesis_status,
      priority_score: calculatePriorityScore(student, thesis_status),
      status: "Menunggu Konfirmasi",
      booking_time: booking_time || formatBookingTimeFromSchedule(schedule),
      catatan: catatan || "Tidak ada catatan tambahan.",
      catatanDosen: "",
      location: "Google Meet",
      created_at: new Date().toISOString(),
    };

    setBookings((prev) => [booking, ...prev]);
    return booking;
  };

  const updateBookingStatus = (bookingId, status, updates = {}) => {
    if (!BOOKING_STATUSES.includes(status)) {
      throw new Error(`Status booking tidak valid: ${status}`);
    }

    setBookings((prev) =>
      prev.map((booking) =>
        Number(booking.id) === Number(bookingId)
          ? {
              ...booking,
              ...updates,
              status,
              updated_at: new Date().toISOString(),
            }
          : booking
      )
    );
  };

  const updateCurrentProfile = (updates, role = "mahasiswa") => {
    if (role === "dosen") {
      setLecturers((prev) =>
        prev.map((lecturer) =>
          lecturer.id === currentDosen.id ? { ...lecturer, ...updates } : lecturer
        )
      );
      setUsers((prev) =>
        prev.map((user) =>
          user.role === "dosen" && user.lecturer_id === currentDosen.id
            ? { ...user, ...updates }
            : user
        )
      );
      return;
    }

    setStudents((prev) =>
      prev.map((student) =>
        student.id === currentUser.id ? { ...student, ...updates } : student
      )
    );
    setUsers((prev) =>
      prev.map((user) =>
        user.role === "mahasiswa" && user.student_id === currentUser.id
          ? { ...user, ...updates }
          : user
      )
    );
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
      addBooking,
      updateBookingStatus,
      updateCurrentProfile,
    }),
    [users, students, lecturers, schedules, bookings, currentUser, currentDosen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext harus digunakan di dalam AppProvider");
  }

  return context;
}
