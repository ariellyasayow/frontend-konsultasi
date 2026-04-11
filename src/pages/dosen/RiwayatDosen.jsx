import React, { useState } from "react";

export default function RiwayatDosen() {
  const [activeTab, setActiveTab] = useState("Semua Peran");

  // Mock Data Riwayat Bimbingan
  const historyData = [
    {
      id: 1,
      nama: "Karen Putri Wendry",
      program: "Kandidat S1",
      topik: "Tinjauan Metodologi",
      subTopik: "Analisis Kuantitatif",
      tanggal: "12 Okt 2026",
      waktu: "14:00 - 15:30",
      status: "SELESAI",
      inisial: "K",
      color: "bg-teal-600"
    },
    {
      id: 2,
      nama: "Marcovan Pieter",
      program: "Mahasiswa S1",
      topik: "Sintesis Literatur",
      subTopik: "Arsitektur Sistem",
      tanggal: "28 Sep 2026",
      waktu: "09:00 - 10:00",
      status: "SELESAI",
      inisial: "M",
      color: "bg-orange-500"
    },
    {
      id: 3,
      nama: "Ariellya Putri",
      program: "Mahasiswa S1",
      topik: "Sidang Proposal Tesis",
      subTopik: "Komite Etika & AI",
      tanggal: "15 Agu 2026",
      waktu: "11:00 - 13:00",
      status: "SELESAI",
      inisial: "A",
      color: "bg-blue-600"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto font-sans pb-12">
      
      {/* Header Halaman */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#0B1B3D] mb-3">Riwayat Bimbingan Mahasiswa</h1>
        <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
          Log komprehensif dari semua konsultasi tesis dan sesi bimbingan yang telah selesai. Tinjau masukan sebelumnya dan pencapaian akademik.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* ================= KOLOM KIRI (Daftar Riwayat) ================= */}
        <div className="xl:col-span-2">
          <div className="bg-slate-50/80 rounded-3xl p-6 lg:p-8 border border-gray-100">
            
            {/* Judul & Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <h2 className="text-xl font-bold text-[#0B1B3D]">Sesi Terbaru</h2>
              
              <div className="flex p-1 bg-white border border-gray-200 rounded-full shadow-sm">
                {["Semua Peran", "Mahasiswa", "Dosen"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                      activeTab === tab 
                        ? "bg-white text-[#0B1B3D] shadow-sm ring-1 ring-gray-200" 
                        : "text-gray-500 hover:text-gray-700"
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
              {historyData.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-4 lg:px-6 shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center gap-4 transition-all hover:shadow-md hover:border-gray-300 group">
                  
                  {/* Nama & Profil (Col 4) */}
                  <div className="flex items-center gap-4 md:w-4/12 shrink-0">
                    <div className={`w-12 h-12 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-inner ${item.color}`}>
                      {item.inisial}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0B1B3D] group-hover:text-teal-700 transition-colors cursor-pointer">{item.nama}</h3>
                      <p className="text-xs text-gray-500">{item.program}</p>
                    </div>
                  </div>

                  {/* Topik & Fokus (Col 4) */}
                  <div className="md:w-4/12 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50">
                    <h4 className="font-bold text-slate-800 text-sm">{item.topik}</h4>
                    <p className="text-xs text-gray-500">{item.subTopik}</p>
                  </div>

                  {/* Tanggal (Col 3) */}
                  <div className="md:w-3/12 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50">
                    <h4 className="font-bold text-slate-800 text-sm">{item.tanggal}</h4>
                    <p className="text-xs text-gray-500">{item.waktu}</p>
                  </div>

                  {/* Status & Aksi (Col 1) */}
                  <div className="flex items-center justify-between md:justify-end md:w-1/12 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50">
                    <span className="md:hidden text-xs font-bold text-gray-400 uppercase">Status:</span>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 bg-teal-100 text-teal-700 text-[9px] font-extrabold rounded uppercase tracking-wider">
                        {item.status}
                      </span>
                      <button className="text-gray-400 hover:text-[#0B1B3D] p-1">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ================= KOLOM KANAN (Widgets) ================= */}
        <div className="space-y-6">
          
          {/* Widget 1: Ringkasan Akademik (Dark Theme) */}
          <div className="bg-[#0B1B3D] rounded-3xl p-6 lg:p-8 shadow-xl text-white">
            <h3 className="font-bold text-lg mb-8">Ringkasan Akademik</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-sm text-gray-300 font-medium">Total Jam Bimbingan</span>
                <span className="text-2xl font-black">320j</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-sm text-gray-300 font-medium">Mahasiswa Dilayani</span>
                <span className="text-2xl font-black">45</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-sm text-gray-300 font-medium">Dokumen Diperiksa</span>
                <span className="text-2xl font-black">112</span>
              </div>
            </div>

            <button className="w-full py-3.5 bg-white hover:bg-gray-100 text-[#0B1B3D] text-sm font-extrabold rounded-xl transition-colors shadow-sm">
              Unduh Laporan Tahunan
            </button>
          </div>

          {/* Widget 2: Cari Riwayat (Filter) */}
          <div className="bg-slate-50/80 rounded-3xl p-6 lg:p-8 border border-gray-100">
            <h3 className="font-bold text-[#0B1B3D] text-lg mb-6">Cari Riwayat</h3>
            
            <div className="space-y-5 mb-6">
              <div>
                <label className="block text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-2">Rentang Tanggal</label>
                <div className="relative">
                  <input type="text" placeholder="Pilih tanggal..." className="w-full bg-white border border-gray-200 text-slate-800 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#0B1B3D] text-sm" />
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-2">Kata Kunci</label>
                <div className="relative">
                  <input type="text" placeholder="Cari topik..." className="w-full bg-white border border-gray-200 text-slate-800 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#0B1B3D] text-sm" />
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full py-3 bg-white border-2 border-gray-200 hover:border-[#0B1B3D] text-[#0B1B3D] text-sm font-bold rounded-xl transition-colors shadow-sm">
              Filter Arsip
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}