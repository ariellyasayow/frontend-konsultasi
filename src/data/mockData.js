// Meniru tabel STUDENTS (digabung dengan USERS untuk kemudahan UI)
export const currentUser = {
  id: 1,
  user_id: 101,
  name: "Ariellya Putri",
  email: "s105012024@unklab.ac.id",
  semester: 8,
  major: "Informatika",
  progress: 42 // Tambahan untuk UI Dashboard
};

// Meniru tabel LECTURERS
export const dbLecturers = [
  { id: 1, name: "Dr. Ir. Budi Santoso, M.Kom.", inisial: "B", color: "bg-slate-800", specialization: "Kecerdasan Buatan" },
  { id: 2, name: "Prof. Injilio Orah", inisial: "I", color: "bg-teal-600", specialization: "AI Ethics" },
  { id: 3, name: "Dr. Timothy Umboh", inisial: "T", color: "bg-blue-600", specialization: "Backend Architecture" }
];

// Meniru tabel SCHEDULES (Jadwal Rutin Dosen)
export const dbSchedules = [
  // Jadwal Pak Budi (id: 1)
  { id: 1, lecturer_id: 1, day: "Senin", start_time: "10:00", end_time: "12:00", is_available: true },
  { id: 2, lecturer_id: 1, day: "Kamis", start_time: "14:00", end_time: "16:00", is_available: true },
  
  // Jadwal Prof. Injilio (id: 2)
  { id: 3, lecturer_id: 2, day: "Rabu", start_time: "09:00", end_time: "11:00", is_available: true },
  { id: 4, lecturer_id: 2, day: "Jumat", start_time: "13:00", end_time: "15:00", is_available: false }, // Contoh slot yang sedang penuh
  
  // Jadwal Dr. Timothy (id: 3)
  { id: 5, lecturer_id: 3, day: "Selasa", start_time: "08:00", end_time: "10:30", is_available: true },
  { id: 6, lecturer_id: 3, day: "Rabu", start_time: "15:00", end_time: "17:00", is_available: true }
];

// Meniru tabel BOOKINGS (Riwayat & Pengajuan Aktif)
export const dbBookings = [
  {
    id: 1,
    student_id: 1,
    lecturer_id: 1, // Pak Budi
    topic: "Implementasi Kecerdasan Buatan pada Pengembangan Game Edukasi 3D Sejarah Waruga Minahasa.",
    thesis_status: "Tahap Proposal",
    priority_score: 85,
    status: "Menunggu Konfirmasi",
    booking_time: "2026-04-14T10:00:00"
  },
  {
    id: 2,
    student_id: 1,
    lecturer_id: 2, // Prof Injilio
    topic: "Validasi Instrumen Kuesioner AI",
    thesis_status: "Validasi Instrumen",
    priority_score: 90,
    status: "Disetujui", // Target Mendatang
    booking_time: "2026-04-16T14:00:00"
  }
];