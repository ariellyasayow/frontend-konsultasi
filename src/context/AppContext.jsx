import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const BOOKING_STATUSES = [
  "Menunggu Konfirmasi",
  "Disetujui",
  "Ditolak",
  "Selesai",
  "Dibatalkan",
];

const AppContext = createContext(null);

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
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentUser, setCurrentUser] = useState(null);
  const [currentDosen, setCurrentDosen] = useState(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        // Cek JWT validasi dan dapatkan data user yang login
        const resMe = await axiosInstance.get("/auth/me");
        const userData = resMe.data;

        if (userData.user.role === "mahasiswa") {
          setCurrentUser(userData.mahasiswa);
        } else if (userData.user.role === "dosen") {
          setCurrentDosen(userData.dosen);
        }
        setIsAuthenticated(true);

        // Fetch data aplikasi
        const [resUsers, resStudents, resLecturers, resSchedules, resBookings] = await Promise.all([
          axiosInstance.get("/users"),
          axiosInstance.get("/mahasiswa"),
          axiosInstance.get("/dosen"),
          axiosInstance.get("/schedules"),
          axiosInstance.get("/bookings"),
        ]);

        setUsers(resUsers.data || []);
        setStudents(resStudents.data || []);
        setLecturers(resLecturers.data || []);
        setSchedules(resSchedules.data || []);
        setBookings(resBookings.data || []);

      } catch (error) {
        console.error("Failed to fetch data from backend:", error);
        localStorage.removeItem("token");
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setCurrentUser(null);
    setCurrentDosen(null);
    setIsAuthenticated(false);
    window.location.href = "/login";
  };

  const addBooking = async ({
    student_id = currentUser.id,
    lecturer_id,
    schedule_id,
    topic,
    thesis_status,
    catatan,
    booking_time,
  }) => {
    const student = students.find((item) => item.id === Number(student_id)) || currentUser;
    const schedule = schedules.find((item) => item.id === Number(schedule_id));

    const payload = {
      student_id: Number(student_id),
      lecturer_id: Number(lecturer_id),
      schedule_id: schedule ? schedule.id : 0,
      topic,
      thesis_status,
      status: "Menunggu Konfirmasi",
      booking_time: booking_time || formatBookingTimeFromSchedule(schedule),
      catatan: catatan || "Tidak ada catatan tambahan.",
      catatan_dosen: "",
      location: "Google Meet"
    };

    try {
      const res = await axiosInstance.post("/bookings", payload);
      setBookings((prev) => [res.data, ...prev]);
      return res.data;
    } catch (error) {
      console.error("Error creating booking:", error);
      throw error;
    }
  };

  const updateBookingStatus = async (bookingId, status, updates = {}) => {
    if (!BOOKING_STATUSES.includes(status)) {
      throw new Error(`Status booking tidak valid: ${status}`);
    }

    try {
      const payload = { 
        status, 
        catatan_dosen: updates.catatanDosen || "", 
        location: updates.location || "" 
      };
      await axiosInstance.put(`/bookings/${bookingId}/status`, payload);

      setBookings((prev) =>
        prev.map((booking) =>
          Number(booking.id) === Number(bookingId)
            ? {
                ...booking,
                ...updates,
                status,
              }
            : booking
        )
      );
    } catch (error) {
      console.error("Error updating booking status:", error);
      throw error;
    }
  };

  const updateSchedules = async (newSchedules) => {
    try {
      await axiosInstance.post("/schedules", newSchedules);
      const res = await axiosInstance.get("/schedules");
      setSchedules(res.data || []);
    } catch (error) {
      console.error("Error updating schedules:", error);
      throw error;
    }
  };

  const updateCurrentProfile = (updates, role = "mahasiswa") => {
    // Note: To fully implement this, you'd add a PUT /api/profile endpoint in Go.
    // For now we update the local React state.
    if (role === "dosen") {
      setLecturers((prev) =>
        prev.map((lecturer) =>
          lecturer.id === currentDosen.id ? { ...lecturer, ...updates } : lecturer
        )
      );
      setCurrentDosen(prev => ({ ...prev, ...updates }));
      return;
    }

    setStudents((prev) =>
      prev.map((student) =>
        student.id === currentUser.id ? { ...student, ...updates } : student
      )
    );
    setCurrentUser(prev => ({ ...prev, ...updates }));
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
      isAuthenticated,
      addBooking,
      updateBookingStatus,
      updateSchedules,
      updateCurrentProfile,
      logout,
    }),
    [users, students, lecturers, schedules, bookings, currentUser, currentDosen, isAuthenticated]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f5ef]">
        <div className="text-xl text-[#405a5c] font-semibold">Memuat Data Server...</div>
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
