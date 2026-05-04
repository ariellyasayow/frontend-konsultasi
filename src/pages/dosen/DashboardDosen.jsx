import React, { useState } from "react";
import CardAntrean from "../../components/CardAntrean";
import { useAppContext } from "../../context/AppContext";

export default function DashboardDosen() {
  const { bookings, students, lecturers, currentDosen } = useAppContext();
  const [visibleLimit, setVisibleLimit] = useState(4);

  // LOGIKA: Filter bimbingan yang masuk ke dosen ini & statusnya masih menunggu
  const antreanMahasiswa = bookings
    .filter(b => b.lecturer_id === currentDosen.id && b.status === "Menunggu Konfirmasi")
    .map(booking => {
      // Cari detail mahasiswa berdasarkan student_id
      const mhs = students.find(s => s.id === booking.student_id);
      return {
        ...booking,
        nama: mhs?.name || "Anonim",
        progress: mhs?.progress || 0,
        // Menentukan label status warna untuk UI
        colorStatus: booking.priority_score > 80 ? "mendesak" : booking.priority_score > 50 ? "menengah" : "rendah"
      };
    })
    .sort((a, b) => b.priority_score - a.priority_score); // Urutkan dari skor tertinggi
  const antreanTampil = antreanMahasiswa.slice(0, visibleLimit);
  const semuaAntreanTampil = visibleLimit >= antreanMahasiswa.length;

  return (
    <div className="w-full max-w-6xl mx-auto font-sans pb-12 p-8 lg:p-12">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">Bimbingan Menunggu</h1>
          <p className="text-[#405a5c]/65 text-sm max-w-2xl leading-relaxed">
            Menampilkan permohonan bimbingan untuk <strong>{lecturers.find(l => l.id === currentDosen.id)?.name}</strong>. Antrean diurutkan berdasarkan skor kalkulasi urgensi.
          </p>
        </div>
        
        <div className="text-right">
          <p className="text-[10px] font-bold text-[#5f7e7b] tracking-widest uppercase mb-1">Total Antrean</p>
          <p className="text-2xl font-black text-[#405a5c]">{antreanMahasiswa.length} Mahasiswa</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {antreanMahasiswa.length > 0 ? (
          antreanTampil.map((mhs) => (
            <CardAntrean key={mhs.id} mhs={mhs} />
          ))
        ) : (
          <div className="p-12 text-center bg-white rounded-2xl border-2 border-dashed border-[#c3c1af]/70">
            <p className="text-[#405a5c]/55 font-medium">Semua pengajuan telah ditinjau.</p>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setVisibleLimit((prev) => Math.min(prev + 4, antreanMahasiswa.length))}
          disabled={semuaAntreanTampil}
          className="px-6 py-2.5 border-2 border-[#c3c1af]/60 text-xs font-extrabold text-[#405a5c]/70 rounded-full tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {semuaAntreanTampil ? "Semua Data Tampil" : "Muat Lebih Banyak"}
        </button>
      </div>
    </div>
  );
}
