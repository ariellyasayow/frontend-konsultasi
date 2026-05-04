import React, { useState } from "react";
import ModalDetailJadwal from "../../components/ModalDetailJadwal";
import { useAppContext } from "../../context/AppContext";

export default function RiwayatMahasiswa() {
  const { bookings, lecturers, currentUser } = useAppContext();
  const [filter, setFilter] = useState("Semua");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedRiwayat, setSelectedRiwayat] = useState(null);
  const riwayatSelesai = bookings.filter(b => b.student_id === currentUser.id && b.status === "Selesai");

  // Dalam versi Convex nanti, query history cukup memfilter status final.
  const riwayatData = bookings
    .filter((booking) =>
      booking.student_id === currentUser.id &&
      ["Selesai", "Ditolak"].includes(booking.status)
    )
    .map(booking => {
    const dosen = lecturers.find(l => l.id === booking.lecturer_id);
    
    return {
      ...booking,
      dosenDetail: dosen,
      namaDosen: dosen?.name || "Dosen Tidak Ditemukan",
      inisialDosen: dosen?.inisial || "?",
      tanggalFormat: new Date(booking.booking_time).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
      waktuFormat: new Date(booking.booking_time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + " WITA",
      statusFinal: booking.status,
      catatanDosen: booking.catatanDosen || (booking.status === "Selesai" 
        ? "Bimbingan berjalan lancar. Lanjutkan ke tahap berikutnya sesuai revisi yang dibahas." 
        : "Jadwal bentrok dengan rapat prodi. Silakan ajukan ulang jadwal lain."),
    };
  });

  // Logika Filter Data
  const dataTampil = riwayatData.filter(item => {
    if (filter === "Semua") return true;
    return item.statusFinal === filter;
  });

  // Fungsi untuk membuka Modal Detail
  const handleLihatDetail = (item) => {
    setSelectedRiwayat(item);
    setIsDetailModalOpen(true);
  };

  return (
    <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
      {/* Header Halaman */}
      <div className="mb-8 border-b border-[#c3c1af]/60 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-[#5f7e7b] tracking-widest uppercase mb-2">Arsip Akademik</p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-2">Riwayat Bimbingan</h1>
          <p className="text-[#405a5c]/65 text-sm max-w-2xl">
            Tinjau kembali catatan, masukan, dan status dari semua sesi konsultasi yang telah Anda lakukan sebelumnya.
          </p>
        </div>
        
        {/* Tombol Cetak Lembar Kendali */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-white border border-[#405a5c] text-[#405a5c] hover:bg-[#405a5c] hover:text-white font-bold rounded-xl shadow-sm transition-all flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z"></path>
          </svg>
          Cetak Lembar Kendali
        </button>
      </div>

      {/* Tabs Filter */}
      <div className="flex gap-2 mb-6">
        {["Semua", "Selesai", "Ditolak"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-5 py-2 text-sm font-bold rounded-full transition-all ${
              filter === tab 
                ? "bg-[#405a5c] text-white shadow-md" 
                : "bg-[#c3c1af]/30 text-[#405a5c]/65 hover:bg-[#c3c1af]/50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List Riwayat */}
      <div className="space-y-4">
        {dataTampil.length > 0 ? (
          dataTampil.map((item) => (
            <div key={item.id} className="bg-white border border-[#c3c1af]/40 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
              
              {/* Kolom Info Utama */}
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-12 h-12 rounded-full ${item.dosenDetail?.color || 'bg-[#405a5c]'} flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-inner`}>
                  {item.inisialDosen}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-[#405a5c] text-lg">{item.namaDosen}</h3>
                    {/* Badge Status */}
                    <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full tracking-wide ${
                      item.statusFinal === "Selesai" ? "bg-[#5f7e7b]/15 text-[#405a5c]" : "bg-[#c3c1af]/35 text-[#405a5c]"
                    }`}>
                      {item.statusFinal}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#405a5c]/80 mb-1">{item.topic}</p>
                  
                  {/* Catatan / Alasan */}
                  {item.statusFinal === "Selesai" ? (
                    <p className="text-xs text-[#405a5c]/65 flex items-start gap-1.5 mt-2 bg-[#f0efe6]/60 p-2 rounded-md border border-[#c3c1af]/40 italic">
                      <svg className="w-4 h-4 text-[#5f7e7b] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      "{item.catatanDosen}"
                    </p>
                  ) : (
                    <p className="text-xs text-[#405a5c] flex items-start gap-1.5 mt-2 bg-[#f0efe6]/80 p-2 rounded-md border border-[#c3c1af]/50 italic">
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      "{item.catatanDosen}"
                    </p>
                  )}
                </div>
              </div>

              {/* Kolom Waktu & Aksi */}
              <div className="flex flex-col lg:items-end gap-3 shrink-0 border-t lg:border-t-0 lg:border-l border-[#c3c1af]/40 pt-4 lg:pt-0 lg:pl-6 min-w-[150px]">
                <div className="text-left lg:text-right">
                  <p className="text-sm font-bold text-[#405a5c]">{item.tanggalFormat}</p>
                  <p className="text-xs text-[#405a5c]/55">{item.waktuFormat}</p>
                </div>
                <button 
                  onClick={() => handleLihatDetail(item)}
                  className="text-sm font-semibold text-[#5f7e7b] hover:text-[#405a5c] transition-colors"
                >
                  Lihat Detail →
                </button>
              </div>

            </div>
          ))
        ) : (
          /* State Kosong */
          <div className="text-center py-16 bg-white border border-dashed border-[#c3c1af]/40 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
            <p className="text-[#405a5c]/65 font-medium">Tidak ada riwayat bimbingan pada filter ini.</p>
          </div>
        )}
      </div>

      {/* 3. MODAL DETAIL JADWAL (Hanya dirender jika ada data yang dipilih) */}
      {selectedRiwayat && (
        <ModalDetailJadwal 
          isOpen={isDetailModalOpen} 
          onClose={() => setIsDetailModalOpen(false)} 
          data={selectedRiwayat}
          dosen={selectedRiwayat.dosenDetail}
        />
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B3D]/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="sticky top-4 ml-auto mr-4 mt-4 w-10 h-10 rounded-full bg-white border border-[#c3c1af]/60 text-[#405a5c] hover:bg-red-50 hover:text-red-600 hover:border-red-100 shadow-sm transition-all flex items-center justify-center z-10"
              aria-label="Tutup lembar kendali"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>

            <section className="px-6 pb-6 pt-2 md:px-10 md:pb-10 text-[#405a5c]">
              <header className="text-center border-b border-[#c3c1af]/70 pb-6 mb-6">
                <p className="text-xs font-bold text-[#5f7e7b] tracking-widest uppercase mb-2">Lembar Kendali Digital</p>
                <h2 className="text-2xl font-black text-[#405a5c]">LEMBAR KENDALI BIMBINGAN SKRIPSI</h2>
                <p className="mt-2 text-sm text-[#405a5c]/65">Dokumen validasi sesi bimbingan akademik mahasiswa.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#f0efe6]/60 border border-[#c3c1af]/50 rounded-2xl p-5 mb-6">
                <div>
                  <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">Nama Mahasiswa</p>
                  <p className="font-bold text-[#405a5c]">{currentUser.name}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">NIM / Email</p>
                  <p className="font-bold text-[#405a5c] break-all">{currentUser.nim || currentUser.email}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">Program Studi</p>
                  <p className="font-bold text-[#405a5c]">{currentUser.major}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">Total Sesi Tervalidasi</p>
                  <p className="font-bold text-[#405a5c]">{riwayatSelesai.length} Sesi</p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-[#c3c1af]">
                <table className="w-full border-collapse border border-[#c3c1af] text-sm">
                  <thead className="bg-[#405a5c] text-white">
                    <tr>
                      <th className="border border-[#c3c1af] px-4 py-3 text-left font-bold">No</th>
                      <th className="border border-[#c3c1af] px-4 py-3 text-left font-bold">Tanggal</th>
                      <th className="border border-[#c3c1af] px-4 py-3 text-left font-bold">Topik Pembahasan</th>
                      <th className="border border-[#c3c1af] px-4 py-3 text-left font-bold">Validasi Dosen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riwayatSelesai.length > 0 ? (
                      riwayatSelesai.map((booking, index) => (
                        <tr key={booking.id} className="odd:bg-white even:bg-[#f0efe6]/35">
                          <td className="border border-[#c3c1af] px-4 py-3 font-bold text-[#405a5c]">{index + 1}</td>
                          <td className="border border-[#c3c1af] px-4 py-3 text-[#405a5c]/75">
                            {new Date(booking.booking_time).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </td>
                          <td className="border border-[#c3c1af] px-4 py-3 text-[#405a5c] font-medium">{booking.topic}</td>
                          <td className="border border-[#c3c1af] px-4 py-3">
                            <span className="inline-block px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase rounded">Tervalidasi Digital</span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="border border-[#c3c1af] px-4 py-8 text-center text-[#405a5c]/65 font-medium">
                          Belum ada sesi bimbingan selesai yang dapat dicetak.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <footer className="mt-8 flex flex-col sm:flex-row justify-end gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 rounded-xl border border-[#c3c1af]/70 text-[#405a5c] font-bold hover:bg-[#f0efe6] transition-all"
                >
                  Batal
                </button>
                <button
                  onClick={() => window.print()}
                  className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl px-6 py-3 font-bold shadow-md hover:shadow-lg transition-all"
                >
                  Simpan sebagai PDF
                </button>
              </footer>
            </section>
          </div>
        </div>
      )}

    </main>
  );
}
