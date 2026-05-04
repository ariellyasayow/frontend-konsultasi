// Meniru tabel STUDENTS (Kumpulan Mahasiswa di Sistem)
export const dbStudents = [
  { id: 1, name: "Ariellya Putri", major: "Informatika", semester: 8, progress: 42 },
  { id: 2, name: "Karen Putri Wendry", major: "Informatika", semester: 8, progress: 80 },
  { id: 3, name: "Marcovan Pieter", major: "Informatika", semester: 6, progress: 35 },
  { id: 4, name: "Elena Rodriguez", major: "Sistem Informasi", semester: 8, progress: 45 },
  { id: 5, name: "Tobias Vanhoutte", major: "Informatika", semester: 12, progress: 15 }
];

// Meniru sesi Login (Mahasiswa yang sedang aktif)
export const currentUser = {
  id: 1,
  user_id: 101,
  name: "Ariellya Putri",
  email: "s105012024@unklab.ac.id",
  semester: 8,
  major: "Informatika",
  progress: 42
};

// Meniru tabel LECTURERS (Dosen Pembimbing)
export const dbLecturers = [
  { id: 1, name: "Dr. Ir. Budi Santoso, M.Kom.", inisial: "B", color: "bg-[#405a5c]", specialization: "Kecerdasan Buatan" },
  { id: 2, name: "Prof. Injilio Orah", inisial: "I", color: "bg-[#5f7e7b]", specialization: "AI Ethics" },
  { id: 3, name: "Dr. Timothy Umboh", inisial: "T", color: "bg-[#c3c1af]", specialization: "Backend Architecture" }
];

// Meniru tabel SCHEDULES (Jadwal Rutin Dosen)
export const dbSchedules = [
  // Jadwal Pak Budi (id: 1)
  { id: 1, lecturer_id: 1, day: "Senin", start_time: "10:00", end_time: "12:00", is_available: true },
  { id: 2, lecturer_id: 1, day: "Kamis", start_time: "14:00", end_time: "16:00", is_available: true },
  
  // Jadwal Prof. Injilio (id: 2)
  { id: 3, lecturer_id: 2, day: "Rabu", start_time: "09:00", end_time: "11:00", is_available: true },
  { id: 4, lecturer_id: 2, day: "Jumat", start_time: "13:00", end_time: "15:00", is_available: false },
  
  // Jadwal Dr. Timothy (id: 3)
  { id: 5, lecturer_id: 3, day: "Selasa", start_time: "08:00", end_time: "10:30", is_available: true },
  { id: 6, lecturer_id: 3, day: "Rabu", start_time: "15:00", end_time: "17:00", is_available: true }
];

// Meniru tabel BOOKINGS (Riwayat & Pengajuan Aktif)
export const dbBookings = [
  // ========================================================
  // 1. DATA PENGAJUAN MAHASISWA LOGIN (Ariellya)
  // ========================================================
  {
    id: 1,
    student_id: 1,
    lecturer_id: 1, // Pak Budi
    topic: "Implementasi Kecerdasan Buatan pada Pengembangan Game Edukasi 3D Sejarah Waruga Minahasa.",
    thesis_status: "Tahap Proposal",
    priority_score: 85,
    status: "Menunggu Konfirmasi",
    booking_time: "2026-04-14T10:00:00",
    catatan: "Mohon ketersediaan waktunya Pak untuk membahas validasi instrumen pada proyek Waruga Minahasa saya."
  },
  {
    id: 2,
    student_id: 1,
    lecturer_id: 2, // Prof Injilio
    topic: "Validasi Instrumen Kuesioner AI",
    thesis_status: "Validasi Instrumen",
    priority_score: 90,
    status: "Disetujui", // Masuk ke Target Mendatang
    booking_time: "2026-04-16T14:00:00",
    catatan: "Saya akan membawa cetakan draf instrumen."
  },

  // ========================================================
  // 2. DATA ANTREAN UNTUK DASHBOARD DOSEN (Milik Pak Budi)
  // ========================================================
  {
    id: 3, 
    student_id: 2, // Karen
    lecturer_id: 1, 
    topic: "Adoption of Artificial Intelligence Tools in Programming Learning",
    thesis_status: "Validasi Instrumen", 
    priority_score: 98, 
    status: "Menunggu Konfirmasi",
    booking_time: "2026-04-14T10:00:00",
    catatan: "Mahasiswa meminta validasi segera pada kuesioner sebelum disebarkan ke responden mahasiswa angkatan 2024."
  },
  {
    id: 4, 
    student_id: 3, // Marcovan
    lecturer_id: 1, 
    topic: "Implementasi Backend File Uploader dengan Golang & Vite",
    thesis_status: "Tahap Proposal", 
    priority_score: 74, 
    status: "Menunggu Konfirmasi",
    booking_time: "2026-04-14T10:00:00",
    catatan: "Kerangka awal untuk Bab 1 dan 2 siap ditinjau. Mahasiswa mencari panduan dalam menentukan arsitektur database."
  },
  {
    id: 5, 
    student_id: 4, // Elena
    lecturer_id: 1, 
    topic: "Dampak Emisi Karbon Individu pada Perubahan Iklim",
    thesis_status: "Tinjauan Pustaka", 
    priority_score: 42, 
    status: "Menunggu Konfirmasi",
    booking_time: "2026-04-14T10:00:00",
    catatan: "Memperbarui tinjauan pustaka menyusul publikasi laporan IPCC terbaru. Meminta persetujuan bibliografi."
  },
  {
    id: 6, 
    student_id: 5, // Tobias
    lecturer_id: 1, 
    topic: "Game Development: 3D Storytelling Sejarah Waruga",
    thesis_status: "Butuh Tindakan", 
    priority_score: 12, 
    status: "Menunggu Konfirmasi",
    booking_time: "2026-04-14T10:00:00",
    catatan: "Mahasiswa gagal menghadiri tiga sesi terjadwal terakhir. Diperlukan tinjauan pemberitahuan formal dari fakultas."
  }
];
