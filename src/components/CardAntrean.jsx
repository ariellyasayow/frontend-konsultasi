import React from "react";
import { useNavigate } from "react-router-dom";

export default function CardAntrean({ mhs }) {
  const navigate = useNavigate();

  // Fungsi saat tombol di kartu ditekan
  const handleAksi = (mode) => {
    // Arahkan dosen ke halaman detail yang baru kita buat
    navigate(`/dosen/detail-pengajuan/${mhs.id}?aksi=${mode}`);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group">
      
      <div className="flex gap-5 flex-1">
        {/* Indikator Skor Prioritas */}
        <div className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl border shrink-0 ${
          mhs.priority_score > 80 ? "bg-[#5f7e7b]/15 border-[#5f7e7b]/30" : 
          mhs.priority_score > 50 ? "bg-[#c3c1af]/25 border-[#c3c1af]/60" : "bg-[#f0efe6] border-[#c3c1af]/60"
        }`}>
          <span className={`text-2xl font-black leading-none ${
            mhs.priority_score > 80 ? "text-[#405a5c]" : 
            mhs.priority_score > 50 ? "text-[#5f7e7b]" : "text-[#405a5c]/70"
          }`}>
            {mhs.priority_score}
          </span>
          <span className="text-[8px] font-extrabold text-[#405a5c]/50 uppercase tracking-widest mt-1">Skor</span>
        </div>
        
        <div>
          <h3 className="font-bold text-lg text-[#405a5c] mb-1">{mhs.nama}</h3>
          <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-2">{mhs.thesis_status}</p>
          <p className="text-sm text-[#405a5c]/75 font-medium line-clamp-2">Topik: {mhs.topic}</p>
        </div>
      </div>

      {/* Area Tombol Tolak & Terima di Kartu */}
      <div className="flex items-center gap-2 shrink-0">
        <button 
          onClick={() => handleAksi("tolak")}
          className="px-5 py-2.5 bg-white border-2 border-red-200 hover:bg-red-50 text-red-600 text-xs font-bold rounded-xl transition-all"
        >
          Tolak
        </button>
        <button 
          onClick={() => handleAksi("terima")}
          className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          Terima
        </button>
      </div>

    </div>
  );
}
