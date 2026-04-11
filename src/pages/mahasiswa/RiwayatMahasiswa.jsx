import React, { useState } from "react";

export default function RiwayatMahasiswa() {
  // State untuk filter tab (Semua, Selesai, Ditolak)
  const [filter, setFilter] = useState("Semua");

  // Mock Data: Riwayat Bimbingan Mahasiswa
  const riwayatData = [
    {
      id: 1,
      dosen: "Dr. Ir. Budi Santoso, M.Kom.",
      topik: "Validasi Instrumen & Kuesioner Game Sejarah",
      tanggal: "10 Okt 2026",
      waktu: "09:00 AM - 10:30 AM",
      status: "Selesai",
      catatanDosen: "Instrumen sudah cukup baik, lanjutkan ke tahap penyebaran kuesioner.",
    },
    {
      id: 2,
      dosen: "Prof. Injilio Orah",
      topik: "Konsultasi Bab 1 dan Rumusan Masalah AI",
      tanggal: "28 Sep 2026",
      waktu: "01:00 PM - 02:30 PM",
      status: "Selesai",
      catatanDosen: "Fokuskan rumusan masalah pada aspek etika algoritmanya.",
    },
    {
      id: 3,
      dosen: "Dr. Timothy Umboh",
      topik: "Review Arsitektur Backend & Database",
      tanggal: "15 Sep 2026",
      waktu: "03:00 PM - 04:30 PM",
      status: "Ditolak",
      alasanTolak: "Jadwal bentrok dengan rapat dekanat. Silakan ajukan ulang di minggu depan.",
    }
  ];

  // Logika Filter Data
  const dataTampil = riwayatData.filter(item => {
    if (filter === "Semua") return true;
    return item.status === filter;
  });

  return (
    <>
      {/* Header Halaman */}
      <div className="mb-8 border-b border-gray-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">Arsip Akademik</p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-2">Riwayat Bimbingan</h1>
          <p className="text-gray-500 text-sm max-w-2xl">
            Tinjau kembali catatan, masukan, dan status dari semua sesi konsultasi yang telah Anda lakukan sebelumnya.
          </p>
        </div>
        
        {/* Tombol Cetak / Download Laporan (Pemanis UI) */}
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-slate-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
          Unduh Laporan
        </button>
      </div>

      {/* Tabs Filter */}
      <div className="flex gap-2 mb-6">
        {["Semua", "Selesai", "Ditolak"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-5 py-2 text-sm font-bold rounded-full transition-all ${
              filter === tab 
                ? "bg-slate-800 text-white shadow-md" 
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List Riwayat */}
      <div className="space-y-4">
        {dataTampil.length > 0 ? (
          dataTampil.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
              
              {/* Kolom Info Utama */}
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-lg shrink-0">
                  {item.dosen.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-slate-900 text-lg">{item.dosen}</h3>
                    {/* Badge Status */}
                    <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full tracking-wide ${
                      item.status === "Selesai" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 mb-1">{item.topik}</p>
                  
                  {/* Catatan / Alasan */}
                  {item.status === "Selesai" ? (
                    <p className="text-xs text-gray-500 flex items-start gap-1.5 mt-2 bg-gray-50 p-2 rounded-md border border-gray-100">
                      <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      {item.catatanDosen}
                    </p>
                  ) : (
                    <p className="text-xs text-red-500 flex items-start gap-1.5 mt-2 bg-red-50 p-2 rounded-md border border-red-100">
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      {item.alasanTolak}
                    </p>
                  )}
                </div>
              </div>

              {/* Kolom Waktu & Aksi */}
              <div className="flex flex-col lg:items-end gap-3 shrink-0 border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6">
                <div className="text-left lg:text-right">
                  <p className="text-sm font-bold text-slate-800">{item.tanggal}</p>
                  <p className="text-xs text-gray-500">{item.waktu}</p>
                </div>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  Lihat Detail →
                </button>
              </div>

            </div>
          ))
        ) : (
          /* State Kosong (Jika filter tidak menemukan data) */
          <div className="text-center py-16 bg-white border border-dashed border-gray-300 rounded-2xl">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
            <p className="text-gray-500 font-medium">Tidak ada riwayat bimbingan pada filter ini.</p>
          </div>
        )}
      </div>
    </>
  );
}