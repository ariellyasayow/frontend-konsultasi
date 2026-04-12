import React, { useState } from "react";
import { Link } from "react-router-dom";
import { currentUser, dbLecturers, dbBookings } from "../../data/mockData";
import CardDosen from "../../components/CardDosen";
import ModalDetailJadwal from "../../components/ModalDetailJadwal";
import ModalMilestone from "../../components/ModalMilestone"; // 1. IMPORT MODAL BARU

export default function DashboardMahasiswa() {
  const [viewMode, setViewMode] = useState("grid");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMilestoneOpen, setIsMilestoneOpen] = useState(false); // 2. STATE UNTUK MILESTONE

  const bookingMenunggu = dbBookings.find(b => b.status === "Menunggu Konfirmasi");
  const bookingMendatang = dbBookings.find(b => b.status === "Disetujui");
  const dosenMenunggu = bookingMenunggu ? dbLecturers.find(l => l.id === bookingMenunggu.lecturer_id) : null;

  return (
    <div className="max-w-6xl mx-auto font-sans pb-12">
      
      {/* Header Dashboard */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#0B1B3D] mb-3">Dashboard Akademik</h1>
        <p className="text-gray-500 text-sm max-w-3xl leading-relaxed">
          Selamat datang kembali, {currentUser.name}. Tinjau status pengajuan Anda saat ini dan jelajahi mentor fakultas khusus untuk proyek Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* KARTU 1: Menunggu Konfirmasi */}
        {bookingMenunggu ? (
          <Link to="/mahasiswa/status" className="lg:col-span-2 bg-[#FFF9F0] rounded-3xl p-8 border border-orange-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all block group">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-orange-200 text-orange-800 text-[10px] font-extrabold tracking-widest uppercase rounded mb-6">
              ⏳ {bookingMenunggu.status}
            </span>
            <h2 className="text-2xl font-bold text-[#0B1B3D] mb-3 group-hover:text-orange-700 transition-colors">
              Menunggu konfirmasi dari {dosenMenunggu?.name.split(" ")[2] || "Dosen"}
            </h2>
            <p className="text-sm font-medium text-slate-700 mb-8 max-w-xl leading-relaxed">
              Topik: "{bookingMenunggu.topic}"
            </p>
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 ${dosenMenunggu?.color || 'bg-slate-300'} text-white rounded-full flex items-center justify-center font-bold shadow-inner`}>
                {dosenMenunggu?.inisial}
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-0.5">Dosen Pembimbing</p>
                <p className="text-sm font-bold text-[#0B1B3D]">{dosenMenunggu?.name}</p>
              </div>
            </div>
          </Link>
        ) : (
          <div className="lg:col-span-2 bg-gray-50 rounded-3xl p-8 border border-gray-200 flex items-center justify-center">
            <p className="text-gray-500 font-medium">Tidak ada pengajuan yang menunggu.</p>
          </div>
        )}

        <div className="space-y-6">
          {/* KARTU 2: Target Mendatang */}
          {bookingMendatang && (
            <div 
              onClick={() => setIsModalOpen(true)}
              className="bg-white rounded-3xl p-6 border-l-4 border-emerald-500 shadow-sm border-y border-r border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all block group cursor-pointer"
            >
              <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-2">Target Mendatang</p>
              <h3 className="text-xl font-bold text-[#0B1B3D] mb-2 group-hover:text-emerald-600 transition-colors">{bookingMendatang.thesis_status}</h3>
              <p className="text-xs font-bold text-emerald-600">
                {new Date(bookingMendatang.booking_time).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} • {new Date(bookingMendatang.booking_time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
              </p>
            </div>
          )}

          {/* KARTU 3: Progres Proyek (GANTI KE MODAL) */}
          <div 
            onClick={() => setIsMilestoneOpen(true)} // 3. NYALAKAN MODAL MILESTONE
            className="bg-[#0B1B3D] rounded-3xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all block cursor-pointer group"
          >
            <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-2">Progres Proyek</p>
            <h3 className="text-4xl font-black text-white mb-4">{currentUser.progress}%</h3>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${currentUser.progress}%` }}></div>
            </div>
            <p className="text-[9px] text-blue-300 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Klik untuk detail milestone ↗</p>
          </div>
        </div>
      </div>

      {/* Daftar Dosen UI */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B1B3D] mb-1">Daftar Dosen Tersedia</h2>
          <p className="text-sm font-medium text-gray-500">Terhubung dengan para ahli untuk menyempurnakan metodologi penelitian Anda.</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button onClick={() => setViewMode("grid")} className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-white shadow-sm text-slate-800" : "text-gray-400 hover:text-slate-800"}`}><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg></button>
          <button onClick={() => setViewMode("list")} className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-slate-800" : "text-gray-400 hover:text-slate-800"}`}><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg></button>
        </div>
      </div>

      <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6" : "grid grid-cols-1 gap-4 pt-6"}>
        {dbLecturers.map((dosen) => (
          <CardDosen key={dosen.id} dosen={{ ...dosen, nama: dosen.name, fakultas: currentUser.major, keahlian: [dosen.specialization] }} />
        ))}
      </div>

      {/* MODAL AREA */}
      <ModalDetailJadwal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} data={bookingMendatang} dosen={dbLecturers.find(l => l.id === bookingMendatang?.lecturer_id)} />
      
      {/* 4. PANGGIL MODAL MILESTONE */}
      <ModalMilestone isOpen={isMilestoneOpen} onClose={() => setIsMilestoneOpen(false)} progress={currentUser.progress} />

    </div>
  );
}