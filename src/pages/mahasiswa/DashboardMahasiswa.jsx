import React, { useState } from "react";
import { Link } from "react-router-dom";
import CardDosen from "../../components/CardDosen";
import ModalDetailJadwal from "../../components/ModalDetailJadwal";
import { useAppContext } from "../../context/AppContext";

export default function DashboardMahasiswa() {
  const { currentUser, lecturers, bookings } = useAppContext();
  const [viewMode, setViewMode] = useState("grid");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const bookingMenunggu = bookings.find(
    b => b.student_id === currentUser.id && b.status === "Menunggu Konfirmasi"
  );
  const bookingMendatang = bookings.find(
    b => b.student_id === currentUser.id && b.status === "Disetujui"
  );
  const bookingDitolak = bookings.find(
    b => b.student_id === currentUser.id && b.status === "Ditolak" && b.conflict_message
  );
  const dosenMenunggu = bookingMenunggu ? lecturers.find(l => l.id === bookingMenunggu.lecturer_id) : null;
  const dosenPenolak = bookingDitolak ? lecturers.find(l => l.id === bookingDitolak.lecturer_id) : null;
  const totalSesiSelesai = bookings.filter(
    b => b.student_id === currentUser.id && b.status === "Selesai"
  ).length;
  const sesiMenunggu = bookings.filter(
    b => b.student_id === currentUser.id && b.status === "Menunggu Konfirmasi"
  ).length;
  const roadmapSteps = [
    {
      title: "Pra-Penelitian",
      range: "0-24%",
      message: "Fokus pada pencarian literatur dan penentuan rumusan masalah yang kuat.",
    },
    {
      title: "Tahap Proposal",
      range: "25-49%",
      message: "Sedikit lagi menuju Sidang Proposal! Selesaikan Bab 1-3 dan kumpulkan draf.",
    },
    {
      title: "Validasi & Data",
      range: "50-79%",
      message: "Fase inti: kumpulkan data lapangan dan validasi instrumen dengan pembimbing.",
    },
    {
      title: "Finalisasi",
      range: "80-100%",
      message: "Tinjauan akhir laporan dan persiapan administrasi untuk sidang tugas akhir.",
    },
  ];
  const activeStepIndex =
    currentUser.progress >= 80 ? 3 : currentUser.progress >= 50 ? 2 : currentUser.progress >= 25 ? 1 : 0;

  return (
    <div className="w-full max-w-6xl mx-auto font-sans pb-12 p-8 lg:p-12">
      
      {/* Header Dashboard */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">Dashboard Akademik</h1>
        <p className="text-[#405a5c]/65 text-sm max-w-3xl leading-relaxed">
          Selamat datang kembali, {currentUser.name}. Tinjau status pengajuan Anda saat ini dan jelajahi mentor fakultas khusus untuk proyek Anda.
        </p>
      </div>

      <section className="bg-white border border-[#c3c1af]/40 shadow-sm rounded-2xl p-6 mb-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-2">Roadmap Akademik</p>
            <h2 className="text-2xl font-extrabold text-[#405a5c]">Progres Skripsi Anda</h2>
          </div>
          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-full bg-orange-600/10 text-orange-700 text-xs font-black">
            <span>{currentUser.progress}%</span>
            <span className="w-1 h-1 rounded-full bg-orange-600"></span>
            <span>{roadmapSteps[activeStepIndex].title}</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <ol className="min-w-[720px] grid grid-cols-4 gap-0" aria-label="Roadmap progres skripsi">
            {roadmapSteps.map((step, index) => {
              const isCompleted = index < activeStepIndex;
              const isActive = index === activeStepIndex;
              const isPending = index > activeStepIndex;

              return (
                <li key={step.title} className="relative flex flex-col items-center text-center px-3">
                  {index < roadmapSteps.length - 1 && (
                    <div
                      className={`absolute top-6 left-1/2 w-full h-0.5 ${
                        index < activeStepIndex
                          ? "bg-[#405a5c]"
                          : "border-t-2 border-dashed border-[#c3c1af]"
                      }`}
                    ></div>
                  )}

                  <div
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 border-white font-black shadow-sm ${
                      isCompleted
                        ? "bg-[#405a5c] text-white"
                        : isActive
                          ? "bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.4)] animate-pulse"
                          : "bg-[#c3c1af]/30 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                      </svg>
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className={`text-sm font-black ${isPending ? "text-gray-400" : "text-[#405a5c]"}`}>
                      {step.title}
                    </h3>
                    <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isActive ? "text-orange-600" : "text-[#5f7e7b]/70"}`}>
                      {step.range}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 flex items-start gap-4 p-5 bg-white border border-[#c3c1af]/40 rounded-2xl shadow-sm">
          <div className="w-10 h-10 rounded-full bg-[#f0efe6] flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-[#5f7e7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div className="pt-0.5">
            <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">Status Saat Ini</p>
            <p className="text-sm font-bold text-[#405a5c] leading-relaxed">
              {roadmapSteps[activeStepIndex].message}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* KARTU NOTIFIKASI PENOLAKAN (Fase 2) */}
        {bookingDitolak && (
          <div className="lg:col-span-3 bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-4 animate-fade-in-up">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
            <div>
              <h3 className="font-bold text-red-800 text-lg mb-1">Pengajuan Ditolak oleh {dosenPenolak?.name}</h3>
              <p className="text-red-700 text-sm font-medium leading-relaxed">
                {bookingDitolak.conflict_message}
              </p>
              <Link to="/mahasiswa/booking" className="inline-block mt-3 text-red-800 font-bold text-xs uppercase tracking-widest hover:underline">
                Ajukan ke Dosen Lain →
              </Link>
            </div>
          </div>
        )}

        {/* KARTU 1: Menunggu Konfirmasi */}
        {bookingMenunggu ? (
          <Link to="/mahasiswa/status" className="lg:col-span-2 bg-white rounded-2xl p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 block group">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-[10px] font-extrabold tracking-widest uppercase rounded mb-6">
              ⏳ {bookingMenunggu.status}
            </span>
            <h2 className="text-2xl font-bold text-[#405a5c] mb-3 group-hover:text-[#5f7e7b] transition-colors">
              Menunggu konfirmasi dari {dosenMenunggu?.name || "Dosen Pembimbing"}
            </h2>
            <p className="text-sm font-medium text-[#405a5c]/75 mb-8 max-w-xl leading-relaxed">
              Topik: "{bookingMenunggu.topic}"
            </p>
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 ${dosenMenunggu?.color || 'bg-slate-300'} text-white rounded-full flex items-center justify-center font-bold shadow-inner`}>
                {dosenMenunggu?.inisial}
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-[#405a5c]/45 tracking-widest uppercase mb-0.5">Dosen Pembimbing</p>
                <p className="text-sm font-bold text-[#405a5c]">{dosenMenunggu?.name}</p>
              </div>
            </div>
          </Link>
        ) : (
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center">
            <p className="text-[#405a5c]/60 font-medium">Tidak ada pengajuan yang menunggu.</p>
          </div>
        )}

        <div className="space-y-6">
          {/* KARTU 2: Target Mendatang */}
          {bookingMendatang && (
            <div 
              onClick={() => setIsModalOpen(true)}
              className="bg-white rounded-2xl p-6 border border-[#c3c1af]/40 border-l-4 border-l-[#5f7e7b] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 block group cursor-pointer"
            >
              <p className="text-[10px] font-extrabold text-[#405a5c]/45 tracking-widest uppercase mb-2">Target Mendatang</p>
              <h3 className="text-xl font-bold text-[#405a5c] mb-2 group-hover:text-[#5f7e7b] transition-colors">{bookingMendatang.thesis_status}</h3>
              <p className="text-xs font-bold text-[#5f7e7b]">
                {new Date(bookingMendatang.booking_time).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} • {new Date(bookingMendatang.booking_time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
              </p>
            </div>
          )}

          {/* KARTU 3: Statistik Keaktifan */}
          <div className="bg-[#405a5c] text-white rounded-2xl p-6 shadow-md border border-[#c3c1af]/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-[10px] font-bold text-[#c3c1af] tracking-widest uppercase mb-4">STATISTIK BIMBINGAN</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/10 border border-white/10 p-4">
                <p className="text-3xl font-black leading-none mb-2">{totalSesiSelesai}</p>
                <p className="text-[10px] font-bold text-[#f0efe6] uppercase tracking-widest leading-snug">Total Sesi Selesai</p>
              </div>
              <div className="rounded-xl bg-orange-600/90 border border-orange-500 p-4 shadow-md">
                <p className="text-3xl font-black leading-none mb-2">{sesiMenunggu}</p>
                <p className="text-[10px] font-bold text-white uppercase tracking-widest leading-snug">Sesi Menunggu</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-[#f0efe6]/80 leading-relaxed">
              Pantau ritme bimbingan Anda dan jaga momentum penyelesaian skripsi.
            </p>
          </div>
        </div>
      </div>

      {/* Daftar Dosen UI */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#c3c1af]/60 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#405a5c] mb-1">Daftar Dosen Tersedia</h2>
          <p className="text-sm font-medium text-[#405a5c]/65">Terhubung dengan para ahli untuk menyempurnakan metodologi penelitian Anda.</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button onClick={() => setViewMode("grid")} className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-white shadow-sm text-slate-800" : "text-gray-400 hover:text-slate-800"}`}><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg></button>
          <button onClick={() => setViewMode("list")} className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-slate-800" : "text-gray-400 hover:text-slate-800"}`}><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg></button>
        </div>
      </div>

      <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6" : "grid grid-cols-1 gap-4 pt-6"}>
        {lecturers.map((dosen) => (
          <CardDosen key={dosen.id} dosen={{ ...dosen, nama: dosen.name, fakultas: dosen.department || "Fakultas Ilmu Komputer", keahlian: [dosen.specialization] }} />
        ))}
      </div>

      {/* MODAL AREA */}
      <ModalDetailJadwal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} data={bookingMendatang} dosen={lecturers.find(l => l.id === bookingMendatang?.lecturer_id)} />
    </div>
  );
}
