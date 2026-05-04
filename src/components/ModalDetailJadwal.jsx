import React from "react";

export default function ModalDetailJadwal({ isOpen, onClose, data, dosen }) {
  // Cegah error jika data belum siap
  if (!isOpen || !data) return null;

  // LOGIKA DINAMIS: Cek status dari Riwayat (statusFinal) atau Dashboard (status)
  const isDitolak = data.statusFinal === "Ditolak" || data.status === "Ditolak";
  const isSelesai = data.statusFinal === "Selesai";

  // Pengaturan Tema Warna & Teks Berdasarkan Status
  const theme = {
    bgHeader: isDitolak ? "bg-[#f0efe6] border-[#c3c1af]/70" : isSelesai ? "bg-[#f0efe6] border-[#c3c1af]/70" : "bg-[#f0efe6] border-[#c3c1af]/70",
    bgIcon: isDitolak ? "bg-[#405a5c]" : isSelesai ? "bg-[#5f7e7b]" : "bg-[#5f7e7b]",
    textColor: isDitolak ? "text-[#405a5c]" : isSelesai ? "text-[#5f7e7b]" : "text-[#5f7e7b]",
    icon: isDitolak ? "❌" : isSelesai ? "✅" : "📅",
    title: isDitolak ? "Pengajuan Ditolak" : isSelesai ? "Sesi Selesai" : "Detail Bimbingan",
    subtitle: isDitolak ? "Sesi Dibatalkan Dosen" : isSelesai ? "Riwayat Terekam" : "Sesi Telah Disetujui",
    labelPesan: isDitolak ? "Alasan Penolakan" : isSelesai ? "Catatan Hasil Bimbingan" : "Pesan Tambahan Dosen"
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[#405a5c]/40 backdrop-blur-sm" onClick={onClose}></div>

      {/* Konten Modal */}
      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
        
        {/* Header Modal Dinamis */}
        <div className={`p-6 border-b flex justify-between items-center ${theme.bgHeader}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 text-white rounded-xl flex items-center justify-center text-xl ${theme.bgIcon}`}>
              {theme.icon}
            </div>
            <div>
              <h3 className="text-lg font-black text-[#405a5c]">{theme.title}</h3>
              <p className={`text-[10px] font-bold uppercase tracking-widest ${theme.textColor}`}>
                {theme.subtitle}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200/50 rounded-full text-gray-500 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="p-8 space-y-6">
          
          {/* Info Waktu & Lokasi HANYA MUNCUL JIKA TIDAK DITOLAK */}
          {!isDitolak && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f0efe6]/70 p-4 rounded-2xl border border-[#c3c1af]/50">
                  <p className="text-[10px] font-bold text-[#405a5c]/45 uppercase mb-1">Waktu</p>
                  <p className="text-sm font-bold text-[#405a5c]">
                    {data.waktuFormat || "10:00 - 11:30 WITA"}
                  </p>
                </div>
                <div className="bg-[#f0efe6]/70 p-4 rounded-2xl border border-[#c3c1af]/50">
                  <p className="text-[10px] font-bold text-[#405a5c]/45 uppercase mb-1">Lokasi</p>
                  <p className="text-sm font-bold text-[#5f7e7b]">{data.location || "Google Meet"}</p>
                </div>
              </div>

              {/* Link / Tautan */}
              <div className="p-4 bg-[#5f7e7b]/10 border border-[#5f7e7b]/20 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#5f7e7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                  <span className="text-xs font-bold text-[#405a5c]">meet.google.com/abc-defg-hij</span>
                </div>
                <button className="text-[10px] font-black text-white bg-[#5f7e7b] px-3 py-1 rounded-lg hover:bg-[#405a5c]">Salin</button>
              </div>
            </>
          )}

          {/* Pesan dari Dosen (Dinamis Sesuai Status) */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
              {theme.labelPesan}
            </p>
            <p className={`text-sm leading-relaxed italic border-l-4 pl-4 py-1 ${isDitolak ? 'text-[#405a5c] border-[#405a5c]/30 bg-[#f0efe6]/60 rounded-r-lg' : 'text-[#405a5c]/75 border-[#c3c1af]'}`}>
              "{data.catatanDosen || "Halo Ariellya, bimbingan akan kita fokuskan pada validasi kuesioner. Pastikan draf kuesioner sudah di-upload ke Drive."}"
            </p>
          </div>

          {/* Profil Dosen */}
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <div className={`w-10 h-10 ${dosen?.color || 'bg-[#405a5c]'} text-white rounded-full flex items-center justify-center font-bold text-sm shadow-inner`}>
              {dosen?.inisial || "?"}
            </div>
            <div>
              <p className="text-xs font-bold text-[#405a5c]">{dosen?.name || "Dosen"}</p>
              <p className="text-[10px] text-[#405a5c]/55 font-medium">Pembimbing Utama</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
