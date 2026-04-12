import React, { useState } from "react";
// 1. IMPORT DATA DUMMY & KOMPONEN MODAL
import { dbBookings, dbLecturers, dbSchedules } from "../../data/mockData";
import ModalDetailJadwal from "../../components/ModalDetailJadwal";

export default function RiwayatMahasiswa() {
  const [filter, setFilter] = useState("Semua");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRiwayat, setSelectedRiwayat] = useState(null);

  // 2. MENGOLAH DATA DUMMY MENJADI FORMAT RIWAYAT
  // Dalam dunia nyata, ini dipanggil dari API (tabel HISTORY). 
  // Untuk prototipe, kita filter dbBookings dan tambahkan properti buatan.
  const riwayatData = dbBookings.map(booking => {
    const dosen = dbLecturers.find(l => l.id === booking.lecturer_id);
    // Asumsi: Jika priority score genap = Selesai, jika ganjil = Ditolak (Hanya untuk variasi UI Dummy)
    const statusRiwayat = booking.priority_score % 2 === 0 ? "Selesai" : "Ditolak"; 
    
    return {
      ...booking,
      dosenDetail: dosen,
      namaDosen: dosen?.name || "Dosen Tidak Ditemukan",
      inisialDosen: dosen?.inisial || "?",
      tanggalFormat: new Date(booking.booking_time).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
      waktuFormat: new Date(booking.booking_time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + " WITA",
      statusFinal: statusRiwayat,
      catatanDosen: statusRiwayat === "Selesai" 
        ? "Bimbingan berjalan lancar. Lanjutkan ke tahap berikutnya sesuai revisi yang dibahas." 
        : "Jadwal bentrok dengan rapat prodi. Silakan ajukan ulang jadwal lain.",
    };
  });

  // Logika Filter Data
  const dataTampil = riwayatData.filter(item => {
    if (filter === "Semua") return true;
    return item.statusFinal === filter;
  });

  // Fungsi untuk membuka Modal Detail
  const handleLihatDetail = (item) => {
    setSelectedRiwayat(item);
    setIsModalOpen(true);
  };

  return (
    <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
      {/* Header Halaman */}
      <div className="mb-8 border-b border-gray-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">Arsip Akademik</p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-2">Riwayat Bimbingan</h1>
          <p className="text-gray-500 text-sm max-w-2xl">
            Tinjau kembali catatan, masukan, dan status dari semua sesi konsultasi yang telah Anda lakukan sebelumnya.
          </p>
        </div>
        
        {/* Tombol Cetak / Download Laporan */}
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
                <div className={`w-12 h-12 rounded-full ${item.dosenDetail?.color || 'bg-slate-800'} flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-inner`}>
                  {item.inisialDosen}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-slate-900 text-lg">{item.namaDosen}</h3>
                    {/* Badge Status */}
                    <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full tracking-wide ${
                      item.statusFinal === "Selesai" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}>
                      {item.statusFinal}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 mb-1">{item.topic}</p>
                  
                  {/* Catatan / Alasan */}
                  {item.statusFinal === "Selesai" ? (
                    <p className="text-xs text-gray-500 flex items-start gap-1.5 mt-2 bg-gray-50 p-2 rounded-md border border-gray-100 italic">
                      <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      "{item.catatanDosen}"
                    </p>
                  ) : (
                    <p className="text-xs text-red-500 flex items-start gap-1.5 mt-2 bg-red-50 p-2 rounded-md border border-red-100 italic">
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      "{item.catatanDosen}"
                    </p>
                  )}
                </div>
              </div>

              {/* Kolom Waktu & Aksi */}
              <div className="flex flex-col lg:items-end gap-3 shrink-0 border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6 min-w-[150px]">
                <div className="text-left lg:text-right">
                  <p className="text-sm font-bold text-slate-800">{item.tanggalFormat}</p>
                  <p className="text-xs text-gray-500">{item.waktuFormat}</p>
                </div>
                <button 
                  onClick={() => handleLihatDetail(item)}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  Lihat Detail →
                </button>
              </div>

            </div>
          ))
        ) : (
          /* State Kosong */
          <div className="text-center py-16 bg-white border border-dashed border-gray-300 rounded-2xl">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
            <p className="text-gray-500 font-medium">Tidak ada riwayat bimbingan pada filter ini.</p>
          </div>
        )}
      </div>

      {/* 3. MODAL DETAIL JADWAL (Hanya dirender jika ada data yang dipilih) */}
      {selectedRiwayat && (
        <ModalDetailJadwal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          data={selectedRiwayat}
          dosen={selectedRiwayat.dosenDetail}
        />
      )}

    </main>
  );
}