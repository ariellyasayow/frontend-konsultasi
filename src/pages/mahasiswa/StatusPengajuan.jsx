import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

export default function StatusPengajuan() {
  const navigate = useNavigate();
  const { bookings, lecturers, currentUser, updateBookingStatus } = useAppContext();
  
  // Mengambil pengajuan terbaru yang masih perlu dipantau mahasiswa.
  const booking = bookings.find(
    (b) =>
      b.student_id === currentUser.id &&
      ["Menunggu Konfirmasi", "Disetujui", "Ditolak"].includes(b.status)
  );

  const dosen = lecturers.find((l) => l.id === booking?.lecturer_id);

  // Fungsi untuk membatalkan pengajuan
  const handleBatal = async () => {
    if (window.confirm("Apakah Anda yakin ingin membatalkan pengajuan ini?")) {
      try {
        await updateBookingStatus(booking.id, "Dibatalkan");
        alert("Pengajuan berhasil dibatalkan.");
        navigate("/mahasiswa/dashboard");
      } catch (error) {
        alert(error.message || "Gagal membatalkan pengajuan.");
      }
    }
  };

  // Fungsi untuk mengedit (diarahkan kembali ke form pengajuan)
  const handleEdit = () => {
    navigate("/mahasiswa/booking");
  };

  if (!booking) {
    return (
      <div className="w-full max-w-4xl mx-auto font-sans pb-12 p-8 lg:p-12 text-center">
        <Link to="/mahasiswa/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-[#405a5c]/60 hover:text-[#405a5c] mb-8 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Kembali ke Dashboard
        </Link>
        <div className="bg-white rounded-2xl shadow-sm border border-[#c3c1af]/60 p-10">
          <h1 className="text-2xl font-black text-[#405a5c] mb-2">Tidak ada pengajuan aktif</h1>
          <p className="text-sm text-[#405a5c]/65 mb-6">Booking terbaru yang menunggu, disetujui, atau ditolak akan tampil di sini.</p>
          <button onClick={() => navigate("/mahasiswa/booking")} className="px-5 py-3 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
            Ajukan Konsultasi Baru
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto font-sans pb-12 p-8 lg:p-12">
      {/* Tombol Kembali ke Dashboard */}
      <Link to="/mahasiswa/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-[#405a5c]/60 hover:text-[#405a5c] mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Kembali ke Dashboard
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-[#c3c1af]/60 overflow-hidden">
        {/* Header Kartu Status */}
        <div className="bg-[#f0efe6] p-8 border-b border-[#c3c1af]/60 flex justify-between items-center">
          <div>
            <span className="px-3 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-[10px] font-extrabold tracking-widest uppercase rounded mb-3 inline-block">
              {booking.status}
            </span>
            <h1 className="text-2xl font-black text-[#405a5c]">Tinjauan Status Pengajuan</h1>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-1">Nomor Antrean</p>
            <p className="font-mono text-sm font-bold text-[#405a5c]">#BK-{booking.id}2026</p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            {/* Informasi Topik */}
            <section>
              <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">Informasi Penelitian</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#405a5c]/60 mb-1">Topik Penelitian</label>
                  <p className="text-sm font-bold text-[#405a5c] leading-relaxed">{booking.topic}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#405a5c]/60 mb-1">Tahap Bimbingan</label>
                  <p className="text-sm font-semibold text-[#405a5c]/80">{booking.thesis_status}</p>
                </div>
              </div>
            </section>

            {/* Informasi Dosen */}
            <section>
              <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">Dosen Pembimbing</h3>
              <div className="flex items-center gap-4 p-4 bg-[#f0efe6]/70 rounded-2xl border border-[#c3c1af]/50">
                <div className={`w-12 h-12 ${dosen?.color || "bg-[#405a5c]"} text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-inner`}>
                  {dosen?.inisial || "?"}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#405a5c]">{dosen?.name || "Dosen Tidak Ditemukan"}</p>
                  <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-wider">{dosen?.specialization || "Pembimbing Akademik"}</p>
                </div>
              </div>
            </section>
          </div>

          <div className="border-t border-[#c3c1af]/40 pt-8">
            <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">Catatan Anda</h3>
            <p className="text-sm text-[#405a5c]/75 italic leading-relaxed bg-[#f0efe6]/50 p-6 rounded-2xl border border-[#c3c1af]/40">
              "{booking.catatan}"
            </p>
          </div>

          {booking.status !== "Menunggu Konfirmasi" && booking.catatan_dosen && (
            <div className="border-t border-[#c3c1af]/40 pt-8 mt-8">
              <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">Catatan Dosen</h3>
              <p className="text-sm text-[#405a5c]/75 italic leading-relaxed bg-[#f0efe6]/50 p-6 rounded-2xl border border-[#c3c1af]/40">
                "{booking.catatan_dosen}"
              </p>
            </div>
          )}

          {/* Area Tombol Aksi */}
          {booking.status === "Menunggu Konfirmasi" && (
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button 
                onClick={handleEdit}
                className="flex-1 py-3.5 bg-[#f0efe6] hover:bg-[#c3c1af]/50 text-[#405a5c] text-sm font-bold rounded-xl transition-all"
              >
                Ubah Detail
              </button>
              <button 
                onClick={handleBatal}
                className="flex-1 py-3.5 bg-white hover:bg-[#f0efe6] text-[#405a5c] text-sm font-bold rounded-xl border border-[#c3c1af]/60 transition-all"
              >
                Batalkan Sesi
              </button>
            </div>
          )}
        </div>
      </div>
      
      <p className="text-center text-[10px] text-[#405a5c]/45 mt-8 font-medium">
        Terakhir diperbarui {new Date(booking.booking_time).toLocaleString('id-ID')}
      </p>
    </div>
  );
}
