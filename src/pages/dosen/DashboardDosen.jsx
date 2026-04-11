
import React from "react";
import { Link } from "react-router-dom";
import CardAntrean from "../../components/CardAntrean";

export default function DashboardDosen() {
  const antreanMahasiswa = [
    {
      id: 1,
      nama: "Karen Putri Wendry",
      tahap: "VALIDASI INSTRUMEN",
      topik: "Adoption of Artificial Intelligence Tools in Programming Learning",
      catatan: "Mahasiswa meminta validasi segera pada kuesioner sebelum disebarkan ke responden mahasiswa angkatan 2024.",
      skor: 98,
      progress: 80,
      status: "aman",
    },
    {
      id: 2,
      nama: "Marcovan Pieter",
      tahap: "TAHAP PROPOSAL",
      topik: "Implementasi Backend File Uploader dengan Golang & Vite",
      catatan: "Kerangka awal untuk Bab 1 dan 2 siap ditinjau. Mahasiswa mencari panduan dalam menentukan arsitektur database.",
      skor: 74,
      progress: 35,
      status: "menengah",
    },
    {
      id: 3,
      nama: "Elena Rodriguez",
      tahap: "TINJAUAN PUSTAKA",
      topik: "Dampak Emisi Karbon Individu pada Perubahan Iklim",
      catatan: "Memperbarui tinjauan pustaka menyusul publikasi laporan IPCC terbaru. Meminta persetujuan bibliografi.",
      skor: 42,
      progress: 45,
      status: "rendah",
    },
    {
      id: 4,
      nama: "Tobias Vanhoutte",
      tahap: "BUTUH TINDAKAN",
      topik: "Game Development: 3D Storytelling Sejarah Waruga",
      catatan: "Mahasiswa gagal menghadiri tiga sesi terjadwal terakhir. Diperlukan tinjauan pemberitahuan formal dari fakultas.",
      skor: 12,
      progress: 15,
      status: "mendesak",
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Header Halaman */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#0B1B3D] mb-3">Bimbingan Menunggu</h1>
          <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
            Tinjau dan kelola permintaan bimbingan tesis. Antrean diprioritaskan berdasarkan skor kalkulasi urgensi dan kedekatan dengan target.
          </p>
        </div>
        
        <div className="text-right">
          <p className="text-[10px] font-bold text-teal-600 tracking-widest uppercase mb-1">Status Antrean</p>
          <p className="text-2xl font-black text-[#0B1B3D]">4 Permintaan</p>
        </div>
      </div>

      <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-4">Hierarki Skor Prioritas</p>

      {/* List Antrean (Kartu-kartu) */}
      <div className="space-y-4 mb-8">
        {antreanMahasiswa.map((mhs) => (
          <CardAntrean key={mhs.id} mhs={mhs} />
        ))}
      </div>

      <div className="flex justify-center">
        <button className="px-6 py-2.5 border-2 border-gray-100 text-xs font-extrabold text-gray-600 rounded-full tracking-widest uppercase hover:bg-gray-50 transition-colors">
          Muat Lebih Banyak
        </button>
      </div>

    </div>
  );
}