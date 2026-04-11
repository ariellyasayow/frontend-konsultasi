import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function DetailPengajuan() {
  const [showApprovalForm, setShowApprovalForm] = useState(false);

  // Mock Data disesuaikan dengan UI referensi dan konteks proyekmu
  const data = {
    nama: "Karen Putri Wendry",
    program: "S.Kom, Informatika",
    semester: "Tahun Akhir (Sem 8)",
    ipk: "3.92 / 4.0",
    jmlPengajuan: "12 Disetujui",
    topik: "Adopsi AI Tools dalam Pembelajaran Pemrograman",
    bidang: "Kecerdasan Buatan & Rekayasa Perangkat Lunak",
    idRef: "AIL-2026-0082",
    tujuan: "Pengajuan ini berfokus pada analisis efektivitas penggunaan alat kecerdasan buatan (seperti Copilot dan ChatGPT) terhadap pemahaman sintaks dasar pemrograman pada mahasiswa. Penelitian yang diusulkan bertujuan untuk menyelidiki apakah ketergantungan pada AI menghambat pembentukan logika dasar algoritmik.",
    catatan: "Saya telah melampirkan kriteria responden hanya untuk mahasiswa Informatika angkatan 2024. Saya terutama khawatir tentang desain soal kuesioner di bagian C—apakah ini membutuhkan kalibrasi lebih lanjut, Pak?",
    skor: 9.8,
    waktu: "Diajukan 2 hari yang lalu",
    tahap: "Validasi Instrumen",
    konteksDosen: "Mahasiswa ini menunjukkan tingkat pemahaman metodologi kuantitatif yang solid. Pengajuan ini mengikuti diskusi kita sebelumnya tentang pembatasan ruang lingkup AI pada bahasa Python saja.",
    lampiran: [
      { nama: "Kuesioner_v2.pdf", ukuran: "1.4 MB", info: "Diperbarui kemarin", ikon: "text-red-500 bg-red-50" },
      { nama: "Dataset_Awal.csv", ukuran: "842 KB", info: "Diperbarui 2 hari yang lalu", ikon: "text-blue-500 bg-blue-50" }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto font-sans pb-12">
      
      {/* ================= HEADER SECTION ================= */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10">
        <div className="flex-1">
          {/* Breadcrumb */}
          <div className="text-xs font-semibold text-gray-500 flex items-center gap-2 mb-4">
            <Link to="/dosen/dashboard" className="hover:text-[#0B1B3D]">Pengajuan</Link>
            <span>›</span>
            <span className="text-gray-800">Tinjauan Pengajuan</span>
          </div>
          
          {/* Judul Tesis */}
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#0B1B3D] mb-4 leading-tight">
            {data.topik}
          </h1>
          
          {/* Badges Info */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-gray-500">
            <span className="px-3 py-1 bg-orange-100 text-orange-800 font-extrabold tracking-wide uppercase rounded">
              Menunggu Tinjauan
            </span>
            <span>{data.waktu}</span>
            <span>•</span>
            <span>{data.tahap}</span>
          </div>
        </div>

        {/* Kotak Skor Prioritas (Kanan Atas) */}
        <div className="border-2 border-teal-600/20 rounded-xl p-4 text-center min-w-[140px] bg-white">
          <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">Skor Prioritas</p>
          <div className="text-4xl font-black text-[#0B1B3D]">
            {data.skor}<span className="text-xl text-gray-400 font-bold">/10</span>
          </div>
          <p className="text-[9px] font-extrabold text-teal-600 tracking-widest uppercase mt-1">Urgensi Tinggi</p>
        </div>
      </div>

      {/* ================= MAIN CONTENT (GRID) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* KOLOM KIRI (Profil & Konteks) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Kartu Profil Mahasiswa */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 mx-auto bg-teal-600 text-white rounded-2xl flex items-center justify-center font-bold text-3xl shadow-inner relative mb-4">
              {data.nama.charAt(0)}
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <h2 className="text-xl font-bold text-[#0B1B3D]">{data.nama}</h2>
            <p className="text-xs text-gray-500 mb-6">{data.program}</p>

            <div className="space-y-3 text-sm mb-8">
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">Semester</span>
                <span className="font-bold text-slate-800">{data.semester}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">IPK Saat Ini</span>
                <span className="font-bold text-slate-800">{data.ipk}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-500">Pengajuan</span>
                <span className="font-bold text-slate-800">{data.jmlPengajuan}</span>
              </div>
            </div>

            <button className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-lg transition-colors">
              Lihat Riwayat Akademik
            </button>
          </div>

          {/* Kartu Konteks Dosen (Dark Blue Box) */}
          <div className="bg-[#1e293b] rounded-2xl p-6 shadow-md text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2z"/></svg>
            </div>
            <h3 className="flex items-center gap-2 font-bold text-sm mb-4">
              <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Konteks Dosen
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed italic mb-6">
              "{data.konteksDosen}"
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Konsultasi terakhir 14 hari yang lalu
            </div>
          </div>
        </div>

        {/* KOLOM KANAN (Detail Konten & Aksi) */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            {/* Bidang & Ref */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-1">Bidang Studi</p>
                <p className="text-teal-700 font-bold">{data.bidang}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-1">ID REF</p>
                <p className="text-gray-600 font-mono text-sm">{data.idRef}</p>
              </div>
            </div>

            {/* Tujuan Penelitian */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#0B1B3D] mb-3">Tujuan Penelitian</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {data.tujuan}
              </p>
            </div>

            {/* Catatan Pengajuan (Quote) */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#0B1B3D] mb-3">Catatan Pengajuan</h3>
              <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-gray-300 text-sm text-slate-600 leading-relaxed italic">
                "{data.catatan}"
              </div>
            </div>

            {/* Lampiran Sumber Daya */}
            <div className="mb-10">
              <h3 className="text-lg font-bold text-[#0B1B3D] mb-4">Lampiran Sumber Daya</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.lampiran.map((file, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${file.ikon}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0B1B3D]">{file.nama}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{file.ukuran} • {file.info}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= TOMBOL AKSI ================= */}
            <div className="border-t border-gray-100 pt-6">
              {!showApprovalForm ? (
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <button className="px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    Tolak Pengajuan
                  </button>
                  <button className="px-6 py-2.5 text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                    Minta Revisi
                  </button>
                  <button 
                    onClick={() => setShowApprovalForm(true)}
                    className="px-6 py-2.5 text-sm font-bold text-white bg-[#0B1B3D] hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Setujui Bimbingan
                  </button>
                </div>
              ) : (
                /* Form Penjadwalan Muncul Jika "Setujui Bimbingan" Diklik */
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 animate-fade-in">
                  <h4 className="font-bold text-[#0B1B3D] mb-4 text-sm">Tentukan Jadwal & Lokasi</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Jam Mulai</label>
                      <input type="time" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Lokasi / Link GMeet</label>
                      <input type="text" placeholder="Ruang Dosen atau Link Meet" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setShowApprovalForm(false)} className="px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-200 rounded-lg">Batal</button>
                    <button className="px-6 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-lg">Kirim Persetujuan</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Riwayat Terkait (Bagian Bawah) */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
              <h3 className="text-lg font-bold text-[#0B1B3D]">Riwayat Terkait</h3>
              <button className="text-sm font-bold text-teal-600 hover:underline">Arsip Lengkap ↗</button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 border border-emerald-100 bg-emerald-50/30 rounded-xl">
                <svg className="w-5 h-5 text-emerald-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Tinjauan Bab 1 & 2 Selesai</h4>
                  <p className="text-xs text-gray-500 mt-1">10 Okt 2026 • Disetujui oleh Anda</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border border-emerald-100 bg-emerald-50/30 rounded-xl">
                <svg className="w-5 h-5 text-emerald-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Persetujuan Topik AI Tools</h4>
                  <p className="text-xs text-gray-500 mt-1">24 Ags 2026 • Menunggu dosen sekunder</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}