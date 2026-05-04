import React, { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

export default function DetailPengajuan() {
  const navigate = useNavigate();
  const { bookingId } = useParams();
  const [searchParams] = useSearchParams();
  const { bookings, students, schedules, currentDosen, updateBookingStatus } = useAppContext();

  const booking = bookings.find(
    (item) => Number(item.id) === Number(bookingId) && item.lecturer_id === currentDosen.id
  );
  const mahasiswa = students.find((item) => item.id === booking?.student_id);
  const jadwalTersedia = schedules.filter(
    (item) => item.lecturer_id === currentDosen.id && item.is_available
  );

  const requestedAction = searchParams.get("aksi");
  const [actionMode, setActionMode] = useState(
    ["tolak", "terima"].includes(requestedAction) ? requestedAction : null
  );
  const [alasanTolak, setAlasanTolak] = useState("");
  const [jadwalDipilih, setJadwalDipilih] = useState("");

  const buildBookingTime = (scheduleId) => {
    const schedule = schedules.find((item) => item.id === Number(scheduleId));
    if (!schedule) return booking.booking_time;

    const dayIndex = {
      Minggu: 0,
      Senin: 1,
      Selasa: 2,
      Rabu: 3,
      Kamis: 4,
      Jumat: 5,
      Sabtu: 6,
    };

    const date = new Date();
    const targetDay = dayIndex[schedule.day] ?? date.getDay();
    const diff = (targetDay + 7 - date.getDay()) % 7 || 7;
    date.setDate(date.getDate() + diff);

    const [hour, minute] = schedule.start_time.split(":").map(Number);
    date.setHours(hour, minute, 0, 0);

    return date.toISOString();
  };

  const handleTolak = () => {
    if (!alasanTolak.trim()) return alert("Mohon isi alasan penolakan!");

    updateBookingStatus(booking.id, "Ditolak", {
      catatanDosen: alasanTolak.trim(),
    });

    alert("Berhasil: Pengajuan telah ditolak dan mahasiswa akan dinotifikasi.");
    navigate("/dosen/dashboard");
  };

  const handleTerima = () => {
    if (!jadwalDipilih) return alert("Mohon pilih jadwal bimbingan!");

    updateBookingStatus(booking.id, "Disetujui", {
      schedule_id: Number(jadwalDipilih),
      booking_time: buildBookingTime(jadwalDipilih),
      catatanDosen: "Pengajuan disetujui. Silakan hadir sesuai jadwal yang dipilih.",
    });

    alert("Berhasil: Sesi bimbingan disetujui dan masuk ke jadwal mendatang.");
    navigate("/dosen/dashboard");
  };

  if (!booking) {
    return (
      <div className="w-full max-w-4xl mx-auto p-12 text-center">
        <h2 className="text-2xl font-bold text-[#405a5c]/70">
          Tidak ada pengajuan untuk ditinjau.
        </h2>
        <Link to="/dosen/dashboard" className="text-[#5f7e7b] mt-4 inline-block hover:underline">
          Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto font-sans pb-12 p-8 lg:p-12 animate-fade-in-up">
      <Link
        to="/dosen/dashboard"
        className="inline-flex items-center gap-2 text-sm font-bold text-[#405a5c]/60 hover:text-[#405a5c] mb-8 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Kembali ke Antrean
      </Link>

      <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-[#c3c1af]/40 transition-all duration-300 overflow-hidden">
        <div className="bg-[#f0efe6] p-8 border-b border-[#c3c1af]/60 flex justify-between items-center">
          <div>
            <span className="px-3 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-[10px] font-extrabold tracking-widest uppercase rounded mb-3 inline-block">
              Perlu Ditinjau
            </span>
            <h1 className="text-2xl font-black text-[#405a5c]">Tinjauan Bimbingan</h1>
          </div>
          <div className="flex flex-col items-center justify-center w-16 h-16 rounded-2xl bg-[#5f7e7b] border-4 border-white shadow-md transform translate-y-4">
            <span className="text-2xl font-black text-white leading-none">{booking.priority_score}</span>
            <span className="text-[8px] font-extrabold text-white/70 uppercase tracking-widest mt-1">
              Skor
            </span>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <section>
              <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">
                Profil Mahasiswa
              </h3>
              <div className="flex items-center gap-4 p-4 bg-[#f0efe6]/70 rounded-2xl border border-[#c3c1af]/50">
                <div className="w-12 h-12 bg-[#405a5c] text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-inner">
                  {mahasiswa?.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#405a5c]">{mahasiswa?.name}</p>
                  <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-wider">
                    Semester {mahasiswa?.semester} - {mahasiswa?.major}
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">
                Detail Pengajuan
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#405a5c]/60 mb-1">
                    Tahap Skripsi
                  </label>
                  <p className="text-sm font-bold text-[#5f7e7b] uppercase tracking-wide">
                    {booking.thesis_status}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#405a5c]/60 mb-1">
                    Topik Utama
                  </label>
                  <p className="text-sm font-bold text-[#405a5c] leading-relaxed">
                    {booking.topic}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="border-t border-[#c3c1af]/40 pt-8 mb-10">
            <h3 className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest mb-4">
              Catatan dari Mahasiswa
            </h3>
            <p className="text-sm text-[#405a5c]/75 italic leading-relaxed bg-[#f0efe6]/50 p-6 rounded-2xl border border-[#c3c1af]/40">
              "{booking.catatan}"
            </p>
          </div>

          <div className="bg-[#f0efe6]/70 rounded-2xl p-6 border border-[#c3c1af]/60">
            {actionMode === null && (
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setActionMode("tolak")}
                  className="flex-1 py-4 bg-white hover:bg-red-50 text-red-600 text-sm font-bold rounded-xl border border-red-200 transition-all shadow-sm"
                >
                  Tolak Pengajuan
                </button>
                <button
                  onClick={() => setActionMode("terima")}
                  className="flex-1 py-4 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  Setujui & Atur Jadwal
                </button>
              </div>
            )}

            {actionMode === "tolak" && (
              <div className="animate-fade-in-up">
                <label className="block text-xs font-bold text-[#405a5c] uppercase tracking-wide mb-2">
                  Alasan Penolakan (Wajib)
                </label>
                <textarea
                  value={alasanTolak}
                  onChange={(e) => setAlasanTolak(e.target.value)}
                  placeholder="Berikan alasan mengapa pengajuan ini ditolak agar mahasiswa dapat memperbaikinya..."
                  rows="3"
                  className="w-full bg-white border border-[#c3c1af]/70 text-[#405a5c] rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] resize-none mb-4"
                ></textarea>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActionMode(null)}
                    className="px-6 py-3 bg-gray-100 text-gray-700 text-sm font-bold rounded-xl hover:bg-gray-200 transition-all"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleTolak}
                    className="flex-1 py-3 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-700 shadow-md hover:shadow-lg transition-all"
                  >
                    Konfirmasi Tolak
                  </button>
                </div>
              </div>
            )}

            {actionMode === "terima" && (
              <div className="animate-fade-in-up">
                <label className="block text-xs font-bold text-[#405a5c] uppercase tracking-wide mb-2">
                  Pilih Slot Jadwal untuk Mahasiswa
                </label>
                <select
                  value={jadwalDipilih}
                  onChange={(e) => setJadwalDipilih(e.target.value)}
                  className="w-full bg-white border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] font-medium mb-4 cursor-pointer"
                >
                  <option value="" disabled>
                    Pilih jadwal yang tersedia...
                  </option>
                  {jadwalTersedia.map((jadwal) => (
                    <option key={jadwal.id} value={jadwal.id}>
                      {jadwal.day}, {jadwal.start_time} - {jadwal.end_time} WITA (GMeet)
                    </option>
                  ))}
                </select>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActionMode(null)}
                    className="px-6 py-3 bg-gray-100 text-gray-700 text-sm font-bold rounded-xl hover:bg-gray-200 transition-all"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleTerima}
                    disabled={!jadwalDipilih}
                    className={`flex-1 py-3 text-white text-sm font-bold rounded-xl transition-colors shadow-sm ${
                      jadwalDipilih
                        ? "bg-orange-600 hover:bg-orange-700 font-bold shadow-md hover:shadow-lg transition-all"
                        : "bg-[#c3c1af] cursor-not-allowed"
                    }`}
                  >
                    Konfirmasi Persetujuan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
