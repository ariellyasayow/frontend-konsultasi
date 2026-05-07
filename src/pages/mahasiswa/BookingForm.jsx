import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

export default function BookingForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { lecturers, schedules, currentUser, addBooking } = useAppContext();
  const initialDosenId = searchParams.get("dosenId") || "";

  // STATE MANAJEMEN UNTUK FORM
  const [dosenId, setDosenId] = useState(initialDosenId);
  const [topik, setTopik] = useState("");
  const [tahap, setTahap] = useState("proposal");
  const [catatan, setCatatan] = useState("");
  const [jadwalPilih, setJadwalPilih] = useState("");

  // FUNGSI: Menangani saat Dosen dipilih/diubah
  const handleDosenChange = (e) => {
    setDosenId(e.target.value);
    setJadwalPilih(""); // Reset jadwal yang sudah dipilih sebelumnya jika dosen diganti
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const topicLabels = {
      ai_programming: "Adopsi AI dalam Pemrograman",
      game_waruga: "Game Edukasi 3D Waruga",
      lainnya: catatan.trim() || "Topik bimbingan khusus",
    };
    const thesisLabels = {
      proposal: "Tahap Proposal",
      validasi: "Validasi Instrumen",
      finalisasi: "Finalisasi Laporan",
    };

    try {
      await addBooking({
        student_id: currentUser.id,
        lecturer_id: dosenId,
        schedule_id: jadwalPilih,
        topic: topicLabels[topik] || topik,
        thesis_status: thesisLabels[tahap],
        catatan: catatan.trim(),
      });

      alert("Permohonan Bimbingan Berhasil Dikirim!");
      navigate("/mahasiswa/status");
    } catch (error) {
      alert(error.response?.data?.error || error.message || "Gagal mengirim permohonan bimbingan.");
    }
  };

  // VARIABEL BANTUAN: Mendapatkan data detail dosen dan jadwal yang relevan
  const selectedLecturer = lecturers.find(l => l.id === dosenId);
  const availableSchedules = schedules.filter(
    s => s.lecturer_id === dosenId && s.schedule_is_active
  );
  const selectedSchedule = schedules.find(schedule => schedule.id === jadwalPilih);
  const hasConflict = selectedSchedule?.day === "Senin" || selectedSchedule?.day === "Kamis";

  return (
    <>
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        {/* Header Judul */}
        <div className="mb-8 border-b border-[#c3c1af]/60 pb-6">
          <p className="text-xs font-bold text-[#5f7e7b] tracking-widest uppercase mb-2">Manajemen Tugas Akhir</p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">Ajukan Permohonan Bimbingan</h1>
          <p className="text-[#405a5c]/65 text-base max-w-2xl">
            Jadwalkan sesi tinjauan formal dengan dosen pembimbing Anda untuk membahas progres riset, metodologi, atau revisi draf.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Layout Grid 2 Kolom (Kiri: Form, Kanan: Jadwal & Info) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* =============== KOLOM KIRI (FORM UTAMA) =============== */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-[#c3c1af]/60">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                
                {/* 1. Pilih Dosen (Dinamis dari dbLecturers) */}
                <div>
                  <label className="block text-xs font-bold text-[#405a5c] uppercase tracking-wide mb-2">Pilih Mentor Utama</label>
                  <div className="relative">
                    <select 
                      value={dosenId} 
                      onChange={handleDosenChange}
                      required
                      className="w-full appearance-none bg-white border border-[#c3c1af]/50 text-[#405a5c] rounded-xl px-4 py-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent font-medium cursor-pointer"
                    >
                      <option value="" disabled>Pilih Dosen Pembimbing...</option>
                      {lecturers.map((dosen) => (
                        <option key={dosen.id} value={dosen.id}>{dosen.name}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                {/* 2. Topik Bimbingan */}
                <div>
                  <label className="block text-xs font-bold text-[#405a5c] uppercase tracking-wide mb-2">Topik Penelitian</label>
                  <div className="relative">
                    <select 
                      value={topik} 
                      onChange={(e) => setTopik(e.target.value)}
                      required
                      className="w-full appearance-none bg-white border border-[#c3c1af]/50 text-[#405a5c] rounded-xl px-4 py-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent font-medium cursor-pointer"
                    >
                      <option value="" disabled>Pilih Fokus Topik...</option>
                      <option value="ai_programming">Adopsi AI dalam Pemrograman</option>
                      <option value="game_waruga">Game Edukasi 3D Waruga</option>
                      <option value="lainnya">Lainnya (Tulis di catatan)</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Status Skripsi (Tahap Pengajuan) */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-[#405a5c] uppercase tracking-wide mb-3">Tahap Pengajuan Saat Ini</label>
                <div className="grid grid-cols-3 gap-4">
                  {/* Opsi 1 */}
                  <label className={`cursor-pointer border-2 rounded-xl text-center py-4 transition-all ${tahap === 'proposal' ? 'border-[#405a5c] bg-[#f0efe6] text-[#405a5c]' : 'border-[#c3c1af]/50 text-[#405a5c]/45 hover:border-[#c3c1af]'}`}>
                    <input type="radio" name="tahap" value="proposal" className="hidden" onChange={() => setTahap('proposal')} />
                    <span className="block text-xl font-bold mb-1">01</span>
                    <span className="block text-[10px] font-bold tracking-widest uppercase">Penyusunan Proposal</span>
                  </label>
                  {/* Opsi 2 */}
                  <label className={`cursor-pointer border-2 rounded-xl text-center py-4 transition-all ${tahap === 'validasi' ? 'border-[#405a5c] bg-[#f0efe6] text-[#405a5c]' : 'border-[#c3c1af]/50 text-[#405a5c]/45 hover:border-[#c3c1af]'}`}>
                    <input type="radio" name="tahap" value="validasi" className="hidden" onChange={() => setTahap('validasi')} />
                    <span className="block text-xl font-bold mb-1">02</span>
                    <span className="block text-[10px] font-bold tracking-widest uppercase">Validasi Instrumen</span>
                  </label>
                  {/* Opsi 3 */}
                  <label className={`cursor-pointer border-2 rounded-xl text-center py-4 transition-all ${tahap === 'finalisasi' ? 'border-[#405a5c] bg-[#f0efe6] text-[#405a5c]' : 'border-[#c3c1af]/50 text-[#405a5c]/45 hover:border-[#c3c1af]'}`}>
                    <input type="radio" name="tahap" value="finalisasi" className="hidden" onChange={() => setTahap('finalisasi')} />
                    <span className="block text-xl font-bold mb-1">03</span>
                    <span className="block text-[10px] font-bold tracking-widest uppercase">Finalisasi Laporan</span>
                  </label>
                </div>
              </div>

              {/* 4. Catatan Tambahan */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-[#405a5c] uppercase tracking-wide mb-2">Agenda Sesi & Catatan Khusus</label>
                <textarea 
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Detailkan pertanyaan spesifik, kesulitan algoritma, atau bab tesis yang ingin Anda diskusikan..."
                  rows="4"
                  className="w-full bg-white border border-[#c3c1af]/50 text-[#405a5c] rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent resize-none"
                ></textarea>
              </div>

              {/* Tombol Submit Kiri */}
              <button type="submit" disabled={!jadwalPilih} className={`w-full py-4 rounded-xl font-bold text-white flex justify-center items-center gap-2 transition-all ${jadwalPilih ? 'bg-orange-600 hover:bg-orange-700 shadow-md hover:shadow-lg' : 'bg-[#c3c1af] cursor-not-allowed'}`}>
                Konfirmasi Permohonan Bimbingan
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              {!jadwalPilih && <p className="text-center text-xs text-red-500 mt-2">*Pilih jadwal di kolom sebelah kanan terlebih dahulu</p>}
            </div>

            {/* =============== KOLOM KANAN (INFO & JADWAL) =============== */}
            <div className="flex flex-col gap-6">
              
              {/* Kartu Profil Singkat Dosen */}
              {selectedLecturer ? (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#c3c1af]/60 flex items-center gap-4 animate-fade-in-up">
                  <div className={`w-14 h-14 ${selectedLecturer.color} rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner`}>
                    {selectedLecturer.inisial}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#405a5c] text-sm leading-tight mb-1">
                      {selectedLecturer.name}
                    </h3>
                    <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-wider">{selectedLecturer.specialization}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-[#f0efe6]/60 rounded-2xl p-6 border border-dashed border-[#c3c1af] text-center flex flex-col items-center justify-center min-h-[100px]">
                  <p className="text-sm font-medium text-[#405a5c]/65">Pilih mentor di sebelah kiri untuk melihat ketersediaan.</p>
                </div>
              )}

              {/* 5. Pilihan Jadwal Dinamis */}
              {selectedLecturer && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#c3c1af]/60 flex-1 animate-fade-in-up">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-[#405a5c] text-sm tracking-wide uppercase">Slot Mingguan</h3>
                    <span className="text-xs font-semibold text-[#5f7e7b] bg-[#5f7e7b]/10 px-2 py-1 rounded">Tersedia</span>
                  </div>
                  
                  <div className="space-y-3">
                    {availableSchedules.length > 0 ? (
                      availableSchedules.map((slot) => (
                        slot.is_available ? (
                          /* SLOT BISA DIPILIH */
                          <label key={slot.id} className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${jadwalPilih === String(slot.id) ? 'border-[#5f7e7b] bg-[#f0efe6] shadow-sm' : 'border-[#c3c1af]/45 hover:border-[#c3c1af]'}`}>
                            <div className="flex items-center gap-3">
                              <div className={`w-1 h-8 rounded-full ${jadwalPilih === String(slot.id) ? 'bg-[#5f7e7b]' : 'bg-[#c3c1af]'}`}></div>
                              <div>
                                <p className="font-bold text-[#405a5c]">{slot.day}, {slot.start_time} - {slot.end_time}</p>
                                <p className="text-[10px] font-bold text-[#405a5c]/55 uppercase tracking-widest mt-0.5">Ruang Dosen / Gmeet</p>
                              </div>
                            </div>
                            <input type="radio" name="jadwal" value={slot.id} className="hidden" onChange={() => setJadwalPilih(String(slot.id))} />
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${jadwalPilih === String(slot.id) ? 'border-[#5f7e7b]' : 'border-[#c3c1af]'}`}>
                              {jadwalPilih === String(slot.id) && <div className="w-2.5 h-2.5 bg-[#5f7e7b] rounded-full animate-pulse"></div>}
                            </div>
                          </label>
                        ) : (
                          /* SLOT PENUH/DISABLED */
                          <div key={slot.id} className="flex items-center justify-between p-4 rounded-2xl border-2 border-red-50 bg-red-50/40 opacity-70 cursor-not-allowed">
                            <div className="flex items-center gap-3">
                              <div className="w-1 h-8 rounded-full bg-red-300"></div>
                              <div>
                                <p className="font-bold text-slate-700 line-through">{slot.day}, {slot.start_time} — {slot.end_time}</p>
                                <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mt-0.5">Penuh • Mahasiswa Lain</p>
                              </div>
                            </div>
                            <svg className="w-5 h-5 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                          </div>
                        )
                      ))
                    ) : (
                      <p className="text-center text-sm text-gray-500 py-4">Belum ada jadwal yang diatur oleh dosen ini.</p>
                    )}
                  </div>

                  {hasConflict && (
                    <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 animate-fade-in-up">
                      <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path>
                      </svg>
                      <p className="text-sm font-medium text-amber-800 leading-relaxed">
                        <strong>Peringatan Bentrok:</strong> Jadwal ini hanya berjarak 15 menit dari kelas Anda. Pastikan Anda memiliki waktu transisi yang cukup.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Info Tambahan */}
              <div className="bg-slate-100 rounded-2xl p-5 border-l-4 border-slate-400 text-sm text-slate-700 mt-auto">
                <strong className="block mb-1 text-slate-900 font-bold uppercase tracking-wide text-xs">Tips Persiapan</strong>
                Pastikan Anda telah mengunggah dokumen penelitian setidaknya 2 jam sebelum jadwal dimulai untuk direview.
              </div>
            </div>

          </div>
        </form>
      </main>
    </>
  );
}
