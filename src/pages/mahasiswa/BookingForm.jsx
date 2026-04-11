import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function BookingForm() {
  // STATE MANAJEMEN UNTUK FORM
  const [dosen, setDosen] = useState("");
  const [topik, setTopik] = useState("");
  const [tahap, setTahap] = useState("proposal");
  const [catatan, setCatatan] = useState("");
  const [jadwalPilih, setJadwalPilih] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Booking Dikirim:", { dosen, topik, tahap, catatan, jadwalPilih });
    alert("Permohonan Bimbingan Berhasil Dikirim (Simulasi)");
  };

  return (
    <>
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        {/* Header Judul */}
        <div className="mb-8 border-b border-gray-200 pb-6">
          <p className="text-xs font-bold text-teal-600 tracking-widest uppercase mb-2">Manajemen Tugas Akhir</p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">Ajukan Permohonan Bimbingan</h1>
          <p className="text-gray-500 text-base max-w-2xl">
            Jadwalkan sesi tinjauan formal dengan dosen pembimbing Anda untuk membahas progres riset, metodologi, atau revisi draf.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Layout Grid 2 Kolom (Kiri: Form, Kanan: Jadwal & Info) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* =============== KOLOM KIRI (FORM UTAMA) =============== */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* 1. Pilih Dosen */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Pilih Mentor Utama</label>
                  <div className="relative">
                    <select 
                      value={dosen} 
                      onChange={(e) => setDosen(e.target.value)}
                      required
                      className="w-full appearance-none bg-gray-50 border border-gray-200 text-slate-800 rounded-xl px-4 py-4 pr-10 focus:outline-none focus:ring-2 focus:ring-slate-800 font-medium cursor-pointer"
                    >
                      <option value="" disabled>Pilih Dosen Pembimbing...</option>
                      <option value="budi">Dr. Ir. Budi Santoso, M.Kom.</option>
                      <option value="injilio">Prof. Injilio Orah</option>
                      <option value="timothy">Dr. Timothy Umboh</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
                {/* 2. Topik Bimbingan */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Topik Penelitian</label>
                  <div className="relative">
                    <select 
                      value={topik} 
                      onChange={(e) => setTopik(e.target.value)}
                      required
                      className="w-full appearance-none bg-gray-50 border border-gray-200 text-slate-800 rounded-xl px-4 py-4 pr-10 focus:outline-none focus:ring-2 focus:ring-slate-800 font-medium cursor-pointer"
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
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-3">Tahap Pengajuan Saat Ini</label>
                <div className="grid grid-cols-3 gap-4">
                  {/* Opsi 1 */}
                  <label className={`cursor-pointer border-2 rounded-xl text-center py-4 transition-all ${tahap === 'proposal' ? 'border-slate-800 bg-slate-50 text-slate-900' : 'border-gray-100 text-gray-400 hover:border-gray-300'}`}>
                    <input type="radio" name="tahap" value="proposal" className="hidden" onChange={() => setTahap('proposal')} />
                    <span className="block text-xl font-bold mb-1">01</span>
                    <span className="block text-[10px] font-bold tracking-widest uppercase">Penyusunan Proposal</span>
                  </label>
                  {/* Opsi 2 */}
                  <label className={`cursor-pointer border-2 rounded-xl text-center py-4 transition-all ${tahap === 'validasi' ? 'border-slate-800 bg-slate-50 text-slate-900' : 'border-gray-100 text-gray-400 hover:border-gray-300'}`}>
                    <input type="radio" name="tahap" value="validasi" className="hidden" onChange={() => setTahap('validasi')} />
                    <span className="block text-xl font-bold mb-1">02</span>
                    <span className="block text-[10px] font-bold tracking-widest uppercase">Validasi Instrumen</span>
                  </label>
                  {/* Opsi 3 */}
                  <label className={`cursor-pointer border-2 rounded-xl text-center py-4 transition-all ${tahap === 'finalisasi' ? 'border-slate-800 bg-slate-50 text-slate-900' : 'border-gray-100 text-gray-400 hover:border-gray-300'}`}>
                    <input type="radio" name="tahap" value="finalisasi" className="hidden" onChange={() => setTahap('finalisasi')} />
                    <span className="block text-xl font-bold mb-1">03</span>
                    <span className="block text-[10px] font-bold tracking-widest uppercase">Finalisasi Laporan</span>
                  </label>
                </div>
              </div>
              {/* 4. Catatan Tambahan */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Agenda Sesi & Catatan Khusus</label>
                <textarea 
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Detailkan pertanyaan spesifik, kesulitan algoritma, atau bab tesis yang ingin Anda diskusikan..."
                  rows="4"
                  className="w-full bg-gray-50 border border-gray-200 text-slate-800 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-slate-800 resize-none"
                ></textarea>
              </div>
              {/* Tombol Submit Kiri (Bisa juga ditaruh di bawah) */}
              <button type="submit" disabled={!jadwalPilih} className={`w-full py-4 rounded-xl font-bold text-white flex justify-center items-center gap-2 transition-all ${jadwalPilih ? 'bg-slate-900 hover:bg-slate-800' : 'bg-gray-300 cursor-not-allowed'}`}>
                Konfirmasi Permohonan Bimbingan
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              {!jadwalPilih && <p className="text-center text-xs text-red-500 mt-2">*Pilih jadwal di kolom sebelah kanan terlebih dahulu</p>}
            </div>
            {/* =============== KOLOM KANAN (INFO & JADWAL) =============== */}
            <div className="flex flex-col gap-6">
              {/* Kartu Profil Singkat Dosen (Muncul jika dosen dipilih) */}
              {dosen ? (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">
                    {dosen === 'budi' ? 'B' : dosen === 'injilio' ? 'I' : 'T'}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {dosen === 'budi' ? 'Dr. Ir. Budi Santoso' : dosen === 'injilio' ? 'Prof. Injilio Orah' : 'Dr. Timothy Umboh'}
                    </h3>
                    <p className="text-xs text-gray-500">Fakultas Ilmu Komputer</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-teal-100 text-teal-800 text-[9px] font-bold rounded uppercase">Tersedia Hari Ini</span>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-3xl p-6 border border-dashed border-gray-300 text-center">
                  <p className="text-sm text-gray-500">Pilih mentor terlebih dahulu untuk melihat ketersediaan.</p>
                </div>
              )}
              {/* 5. Pilihan Jadwal (Radio Buttons List) */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-1">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-900 text-sm tracking-wide uppercase">Slot Tersedia</h3>
                  <span className="text-xs font-semibold text-gray-400">Hari Ini</span>
                </div>
                <div className="space-y-3">
                  {/* Slot 1 */}
                  <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${jadwalPilih === 'slot1' ? 'border-teal-600 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-1 h-8 rounded-full ${jadwalPilih === 'slot1' ? 'bg-teal-600' : 'bg-gray-300'}`}></div>
                      <div>
                        <p className="font-bold text-slate-900">09:00 AM — 10:30 AM</p>
                        <p className="text-xs text-gray-500">Sesi Pagi • Lab Komputer A</p>
                      </div>
                    </div>
                    <input type="radio" name="jadwal" value="slot1" className="hidden" onChange={() => setJadwalPilih('slot1')} />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${jadwalPilih === 'slot1' ? 'border-teal-600' : 'border-gray-300'}`}>
                      {jadwalPilih === 'slot1' && <div className="w-2.5 h-2.5 bg-teal-600 rounded-full"></div>}
                    </div>
                  </label>
                  {/* Slot 2 (Penuh/Disabled) */}
                  <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-red-50 bg-red-50/50 opacity-60 cursor-not-allowed">
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-8 rounded-full bg-red-300"></div>
                      <div>
                        <p className="font-bold text-slate-700 line-through">01:00 PM — 02:30 PM</p>
                        <p className="text-xs text-red-400">Dipesan • Mahasiswa Lain</p>
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                  </div>
                  {/* Slot 3 */}
                  <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${jadwalPilih === 'slot3' ? 'border-teal-600 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-1 h-8 rounded-full ${jadwalPilih === 'slot3' ? 'bg-teal-600' : 'bg-gray-300'}`}></div>
                      <div>
                        <p className="font-bold text-slate-900">03:00 PM — 04:30 PM</p>
                        <p className="text-xs text-gray-500">Sesi Sore • Ruang Dosen</p>
                      </div>
                    </div>
                    <input type="radio" name="jadwal" value="slot3" className="hidden" onChange={() => setJadwalPilih('slot3')} />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${jadwalPilih === 'slot3' ? 'border-teal-600' : 'border-gray-300'}`}>
                      {jadwalPilih === 'slot3' && <div className="w-2.5 h-2.5 bg-teal-600 rounded-full"></div>}
                    </div>
                  </label>
                </div>
              </div>
              {/* Info Tambahan */}
              <div className="bg-slate-100 rounded-2xl p-5 border-l-4 border-slate-400 text-sm text-slate-700">
                <strong className="block mb-1 text-slate-900">Tips Persiapan</strong>
                Pastikan Anda telah mengunggah draf bab atau dokumen penelitian setidaknya 2 jam sebelum sesi dimulai.
              </div>
            </div>
          </div>
        </form>
      </main>
    </>
  );
}