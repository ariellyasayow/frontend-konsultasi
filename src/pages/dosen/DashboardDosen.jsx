import React, { useState } from "react";
import CardAntrean from "../../components/CardAntrean";
import { useAppContext } from "../../context/AppContext";

export default function DashboardDosen() {
  const { bookings, students, lecturers, currentDosen, updateBookingStatus } = useAppContext();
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
  const sesiDisetujui = bookings
    .filter(b => b.lecturer_id === currentDosen.id && b.status === "Disetujui")
    .map(booking => {
      const mhs = students.find(s => s.id === booking.student_id);
      return {
        ...booking,
        nama: mhs?.name || "Anonim",
        program: mhs ? `Semester ${mhs.semester} - ${mhs.major}` : "Mahasiswa",
      };
    });

  const handleSelesaikan = async (bookingId) => {
    if (!window.confirm("Tandai sesi bimbingan ini sebagai selesai?")) return;

    try {
      await updateBookingStatus(bookingId, "Selesai", {
        catatanDosen: "Sesi bimbingan telah selesai dan tervalidasi digital.",
      });
      alert("✅ Sesi berhasil ditandai selesai dan masuk ke riwayat.");
    } catch (error) {
      alert(error.message || "Gagal menyelesaikan sesi.");
    }
  };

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

      {sesiDisetujui.length > 0 && (
        <section className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <p className="text-xs font-bold text-[#5f7e7b] tracking-widest uppercase mb-1">Jadwal Aktif</p>
              <h2 className="text-2xl font-extrabold text-[#405a5c]">Sesi Disetujui</h2>
            </div>
            <p className="text-sm font-bold text-[#405a5c]/60">{sesiDisetujui.length} sesi menunggu validasi selesai</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sesiDisetujui.map((booking) => (
              <article key={booking.id} className="bg-white rounded-2xl p-6 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">Disetujui</p>
                    <h3 className="font-black text-[#405a5c] leading-tight">{booking.nama}</h3>
                    <p className="text-xs font-medium text-[#405a5c]/60 mt-1">{booking.program}</p>
                  </div>
                  <span className="px-2.5 py-1 bg-[#5f7e7b]/15 text-[#405a5c] rounded-full text-[10px] font-extrabold uppercase">
                    {booking.thesis_status}
                  </span>
                </div>

                <p className="text-sm font-bold text-[#405a5c] mb-2">{booking.topic}</p>
                <p className="text-xs text-[#405a5c]/60 mb-5">
                  {new Date(booking.booking_time).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  •{" "}
                  {new Date(booking.booking_time).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}{" "}
                  WITA
                </p>

                <button
                  onClick={() => handleSelesaikan(booking.id)}
                  className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  Tandai Selesai
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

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
