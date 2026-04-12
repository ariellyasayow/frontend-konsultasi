import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { dbBookings, dbLecturers } from "../../data/mockData";

export default function StatusPengajuan() {
  const navigate = useNavigate();
  
  // Mengambil data bimbingan yang berstatus "Menunggu Konfirmasi"
  const [booking, setBooking] = useState(
    dbBookings.find((b) => b.status === "Menunggu Konfirmasi") || dbBookings[0]
  );

  const dosen = dbLecturers.find((l) => l.id === booking.lecturer_id);

  // Fungsi untuk membatalkan pengajuan
  const handleBatal = () => {
    if (window.confirm("Apakah Anda yakin ingin membatalkan pengajuan ini?")) {
      alert("Pengajuan berhasil dibatalkan.");
      navigate("/mahasiswa/dashboard");
    }
  };

  // Fungsi untuk mengedit (diarahkan kembali ke form pengajuan)
  const handleEdit = () => {
    navigate("/mahasiswa/booking");
  };

  return (
    <div className="max-w-4xl mx-auto font-sans pb-12">
      {/* Tombol Kembali ke Dashboard */}
      <Link to="/mahasiswa/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#0B1B3D] mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Kembali ke Dashboard
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header Kartu Status */}
        <div className="bg-[#FFF9F0] p-8 border-b border-orange-100 flex justify-between items-center">
          <div>
            <span className="px-3 py-1 bg-orange-200 text-orange-800 text-[10px] font-extrabold tracking-widest uppercase rounded mb-3 inline-block">
              {booking.status}
            </span>
            <h1 className="text-2xl font-black text-[#0B1B3D]">Tinjauan Status Pengajuan</h1>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Nomor Antrean</p>
            <p className="font-mono text-sm font-bold text-slate-700">#BK-{booking.id}2026</p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            {/* Informasi Topik */}
            <section>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Informasi Penelitian</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Topik Penelitian</label>
                  <p className="text-sm font-bold text-[#0B1B3D] leading-relaxed">{booking.topic}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Tahap Bimbingan</label>
                  <p className="text-sm font-semibold text-slate-700">{booking.thesis_status}</p>
                </div>
              </div>
            </section>

            {/* Informasi Dosen */}
            <section>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Dosen Pembimbing</h3>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className={`w-12 h-12 ${dosen.color} text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-inner`}>
                  {dosen.inisial}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1B3D]">{dosen.name}</p>
                  <p className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">{dosen.specialization}</p>
                </div>
              </div>
            </section>
          </div>

          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Catatan Anda</h3>
            <p className="text-sm text-slate-600 italic leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-100">
              "Halo Pak, saya ingin berkonsultasi mengenai validasi instrumen penelitian saya yang berfokus pada Game Edukasi 3D Waruga Minahasa. Mohon arahannya untuk jadwal bimbingan."
            </p>
          </div>

          {/* Area Tombol Aksi */}
          {booking.status === "Menunggu Konfirmasi" && (
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button 
                onClick={handleEdit}
                className="flex-1 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-xl transition-all"
              >
                Ubah Detail
              </button>
              <button 
                onClick={handleBatal}
                className="flex-1 py-3.5 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold rounded-xl border border-red-100 transition-all"
              >
                Batalkan Sesi
              </button>
            </div>
          )}
        </div>
      </div>
      
      <p className="text-center text-[10px] text-gray-400 mt-8 font-medium">
        Terakhir diperbarui {new Date(booking.booking_time).toLocaleString('id-ID')}
      </p>
    </div>
  );
}