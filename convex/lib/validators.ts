import { v } from "convex/values";

export const userRole = v.union(
  v.literal("mahasiswa"),
  v.literal("dosen"),
  v.literal("admin"),
);

export const bookingStatus = v.union(
  v.literal("Menunggu Konfirmasi"),
  v.literal("Disetujui"),
  v.literal("Ditolak"),
  v.literal("Selesai"),
  v.literal("Dibatalkan"),
);

export const finalLogbookStatus = v.union(
  v.literal("Selesai"),
  v.literal("Ditolak"),
);

export const thesisStage = v.union(
  v.literal("Tahap Proposal"),
  v.literal("Validasi Instrumen"),
  v.literal("Finalisasi Laporan"),
  v.literal("Tinjauan Pustaka"),
  v.literal("Butuh Tindakan"),
);

export const scheduleDay = v.union(
  v.literal("Senin"),
  v.literal("Selasa"),
  v.literal("Rabu"),
  v.literal("Kamis"),
  v.literal("Jumat"),
  v.literal("Sabtu"),
  v.literal("Minggu"),
);

export const locationType = v.union(
  v.literal("Online"),
  v.literal("Offline"),
  v.literal("Hybrid"),
);

export const conflictType = v.union(
  v.literal("Class Clash"),
  v.literal("Transition Risk"),
  v.literal("Schedule Overlap"),
);

export const digitalStampStatus = v.union(
  v.literal("Tervalidasi Digital"),
  v.literal("Tidak Tervalidasi"),
);

