import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function RiwayatDosen() {
  const { bookings, students, currentDosen } = useAppContext();
  const [activeTab, setActiveTab] = useState("Semua Peran");
  const [keyword, setKeyword] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const historyData = bookings
    .filter((booking) =>
      booking.lecturer_id === currentDosen.id &&
      ["Selesai", "Ditolak"].includes(booking.status)
    )
    .map((booking) => {
      const mahasiswa = students.find((student) => student.id === booking.student_id);

      return {
        id: booking.id,
        nama: mahasiswa?.name || "Mahasiswa Tidak Ditemukan",
        program: mahasiswa ? `Semester ${mahasiswa.semester} - ${mahasiswa.major}` : "Mahasiswa",
        topik: booking.topic,
        subTopik: booking.thesis_status,
        tanggal: new Date(booking.booking_time).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        waktu: `${new Date(booking.booking_time).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })} WITA`,
        status: booking.status,
        inisial: mahasiswa?.name?.charAt(0) || "?",
        color: booking.status === "Selesai" ? "bg-[#5f7e7b]" : "bg-[#405a5c]",
      };
    });
  const normalizedKeyword = keyword.trim().toLowerCase();
  const normalizedDateFilter = dateFilter.trim().toLowerCase();
  const filteredHistoryData = historyData.filter((item) => {
    const matchesTab = activeTab === "Semua Peran" || item.status === activeTab;
    const matchesKeyword =
      !normalizedKeyword ||
      item.nama.toLowerCase().includes(normalizedKeyword) ||
      item.topik.toLowerCase().includes(normalizedKeyword) ||
      item.subTopik.toLowerCase().includes(normalizedKeyword);
    const matchesDate = !normalizedDateFilter || item.tanggal.toLowerCase().includes(normalizedDateFilter);

    return matchesTab && matchesKeyword && matchesDate;
  });
  const totalJamBimbingan = historyData.filter((item) => item.status === "Selesai").length * 2;
  const mahasiswaDilayani = new Set(historyData.map((item) => item.nama)).size;
  const dokumenDiperiksa = historyData.length;

  return (
    <div className="w-full max-w-6xl mx-auto font-sans pb-12 p-8 lg:p-12">
      
      {/* Header Halaman */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">Riwayat Bimbingan Mahasiswa</h1>
        <p className="text-[#405a5c]/65 text-sm max-w-2xl leading-relaxed">
          Log komprehensif dari semua konsultasi tesis dan sesi bimbingan yang telah selesai. Tinjau masukan sebelumnya dan pencapaian akademik.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* ================= KOLOM KIRI (Daftar Riwayat) ================= */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            
            {/* Judul & Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <h2 className="text-xl font-bold text-[#405a5c]">Sesi Terbaru</h2>
              
              <div className="flex p-1 bg-white border border-gray-200 rounded-full shadow-sm">
                {["Semua Peran", "Selesai", "Ditolak"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                      activeTab === tab 
                        ? "bg-[#405a5c] text-white shadow-sm" 
                        : "text-[#405a5c]/65 hover:text-[#405a5c]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Header Tabel (Desktop saja) */}
            <div className="hidden md:grid grid-cols-12 gap-4 mb-4 px-4 text-[10px] font-extrabold text-gray-400 tracking-widest uppercase">
              <div className="col-span-4">Nama Mahasiswa</div>
              <div className="col-span-4">Topik & Fokus</div>
              <div className="col-span-3">Tanggal</div>
              <div className="col-span-1 text-right">Status</div>
            </div>

            {/* List Riwayat */}
            <div className="space-y-3">
              {filteredHistoryData.length > 0 ? (
                filteredHistoryData.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-4 lg:px-6 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-4 group">
                  
                  {/* Nama & Profil (Col 4) */}
                  <div className="flex items-center gap-4 md:w-4/12 shrink-0">
                    <div className={`w-12 h-12 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-inner ${item.color}`}>
                      {item.inisial}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#405a5c] group-hover:text-[#5f7e7b] transition-colors cursor-pointer">{item.nama}</h3>
                      <p className="text-xs text-[#405a5c]/55">{item.program}</p>
                    </div>
                  </div>

                  {/* Topik & Fokus (Col 4) */}
                  <div className="md:w-4/12 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50">
                    <h4 className="font-bold text-[#405a5c] text-sm">{item.topik}</h4>
                    <p className="text-xs text-[#405a5c]/55">{item.subTopik}</p>
                  </div>

                  {/* Tanggal (Col 3) */}
                  <div className="md:w-3/12 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50">
                    <h4 className="font-bold text-[#405a5c] text-sm">{item.tanggal}</h4>
                    <p className="text-xs text-[#405a5c]/55">{item.waktu}</p>
                  </div>

                  {/* Status & Aksi (Col 1) */}
                  <div className="flex items-center justify-between md:justify-end md:w-1/12 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50">
                    <span className="md:hidden text-xs font-bold text-gray-400 uppercase">Status:</span>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-[9px] font-extrabold rounded uppercase tracking-wider">
                        {item.status}
                      </span>
                      <button
                        onClick={() => alert(`Riwayat ${item.status}: ${item.nama} - ${item.topik}`)}
                        className="text-[#405a5c]/45 hover:text-[#405a5c] p-1"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg>
                      </button>
                    </div>
                  </div>

                </div>
              ))
              ) : (
                <div className="text-center py-10 bg-[#f0efe6]/50 border border-dashed border-[#c3c1af]/60 rounded-2xl">
                  <p className="text-sm font-medium text-[#405a5c]/65">Belum ada riwayat untuk filter ini.</p>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ================= KOLOM KANAN (Widgets) ================= */}
        <div className="space-y-6">
          
          {/* Widget 1: Ringkasan Akademik (Dark Theme) */}
          <div className="bg-[#405a5c] rounded-2xl p-6 lg:p-8 shadow-xl text-white">
            <h3 className="font-bold text-lg mb-8">Ringkasan Akademik</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-sm text-gray-300 font-medium">Total Jam Bimbingan</span>
                <span className="text-2xl font-black">{totalJamBimbingan}j</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-sm text-gray-300 font-medium">Mahasiswa Dilayani</span>
                <span className="text-2xl font-black">{mahasiswaDilayani}</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-sm text-gray-300 font-medium">Dokumen Diperiksa</span>
                <span className="text-2xl font-black">{dokumenDiperiksa}</span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-3.5 bg-white hover:bg-[#f0efe6] text-[#405a5c] text-sm font-extrabold rounded-xl transition-colors shadow-sm"
            >
              Unduh Laporan Tahunan
            </button>
          </div>

          {/* Widget 2: Cari Riwayat (Filter) */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <h3 className="font-bold text-[#405a5c] text-lg mb-6">Cari Riwayat</h3>
            
            <div className="space-y-5 mb-6">
              <div>
                <label className="block text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-2">Rentang Tanggal</label>
                <div className="relative">
                  <input
                    type="text"
                    value={dateFilter}
                    onChange={(event) => setDateFilter(event.target.value)}
                    placeholder="Pilih tanggal..."
                    className="w-full bg-white border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] text-sm"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-2">Kata Kunci</label>
                <div className="relative">
                  <input
                    type="text"
                    value={keyword}
                    onChange={(event) => setKeyword(event.target.value)}
                    placeholder="Cari topik..."
                    className="w-full bg-white border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] text-sm"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert("Filter arsip diterapkan. Daftar riwayat sudah mengikuti kata kunci dan tab aktif.")}
              className="w-full py-3 bg-white border-2 border-[#c3c1af]/70 hover:border-[#405a5c] text-[#405a5c] text-sm font-bold rounded-xl transition-colors shadow-sm"
            >
              Filter Arsip
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
