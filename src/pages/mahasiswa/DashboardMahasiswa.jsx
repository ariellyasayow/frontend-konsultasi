
import React from "react";
import { Link } from "react-router-dom";
import CardDosen from "../../components/CardDosen";

export default function DashboardMahasiswa() {
  const daftarDosen = [
    { id: 1, nama: "Dr. Ir. Budi Santoso, M.Kom.", inisial: "B", color: "bg-slate-800", fakultas: "Informatika", keahlian: ["Game Development", "Kecerdasan Buatan"] },
    { id: 2, nama: "Prof. Injilio Orah", inisial: "I", color: "bg-teal-600", fakultas: "Informatika", keahlian: ["AI Ethics", "Data Science"] },
    { id: 3, nama: "Dr. Timothy Umboh", inisial: "T", color: "bg-blue-600", fakultas: "Informatika", keahlian: ["Backend Architecture", "Golang"] },
  ];
  return (
    <>
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        {/* Header Dashboard */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Dashboard Akademik</h1>
          <p className="text-gray-500 text-base">
            Selamat datang kembali, Ariellya. Tinjau status pengajuan Anda saat ini dan jelajahi mentor fakultas khusus untuk proyek Anda.
          </p>
        </div>
        {/* SECTION 1: WIDGET STATUS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Kartu Status Utama (Lebar 2 Kolom) */}
          <div className="lg:col-span-2 bg-orange-50 border border-orange-100 rounded-3xl p-8 relative overflow-hidden">
            {/* Badge Status */}
            <div className="inline-block px-3 py-1 bg-orange-200 text-orange-800 text-xs font-bold tracking-wide rounded-md mb-6 uppercase">
              ⏳ Menunggu Konfirmasi
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Menunggu konfirmasi dari Pak Budi</h2>
            <p className="text-slate-700 text-sm md:text-base max-w-xl font-medium mb-8">
              Topik: "Implementasi Kecerdasan Buatan pada Pengembangan Game Edukasi 3D Sejarah Waruga Minahasa."
            </p>
            {/* Info Dosen */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-sm">
                B
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Dosen Pembimbing</p>
                <p className="text-sm font-bold text-slate-900">Dr. Ir. Budi Santoso, M.Kom.</p>
              </div>
            </div>
          </div>

          {/* Kartu Mini Kanan (Target & Progress) */}
          <div className="flex flex-col gap-6">
            <div className="bg-white border border-emerald-100 border-l-4 border-l-emerald-500 rounded-2xl p-6 shadow-sm flex-1">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Target Mendatang</p>
              <h3 className="text-lg font-bold text-slate-900">Validasi Instrumen</h3>
              <p className="text-sm text-emerald-600 font-medium mt-1">14 Okt 2026 • 10:00 WITA</p>
            </div>
            
            <div className="bg-slate-900 rounded-2xl p-6 shadow-md flex-1 text-white relative overflow-hidden">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Progres Proyek</p>
              <h3 className="text-3xl font-bold mb-4">42%</h3>
              {/* Progress Bar */}
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: '42%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: KATALOG DOSEN */}
        <div>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Daftar Dosen Tersedia</h2>
              <p className="text-sm text-gray-500">Terhubung dengan para ahli untuk menyempurnakan metodologi penelitian Anda.</p>
            </div>
            {/* Tombol View (Grid/List) - Opsional Visual */}
            <div className="hidden md:flex gap-2">
              <button className="p-2 bg-gray-200 text-slate-700 rounded-lg"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg></button>
              <button className="p-2 bg-white border border-gray-200 text-gray-400 rounded-lg hover:bg-gray-50"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg></button>
            </div>
          </div>

          {/* Grid Kartu Dosen */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            {daftarDosen.map((dosen) => (
              <CardDosen key={dosen.id} dosen={dosen} />
            ))}
              <p className="text-sm text-gray-600 mb-5 line-clamp-2">
                Ketua riset untuk Interaksi Manusia-Komputer dan pengembangan Game Edukasi UI/UX.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-md">HCI</span>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-md">Game Dev</span>
              </div>
            </div>

          </div>
      </main>
    </>
  );
}