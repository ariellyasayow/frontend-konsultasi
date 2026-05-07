import React from "react";
import { Link } from "react-router-dom";

export default function CardDosen({ dosen }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
      
      {/* Header Kartu: Profil Dosen */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-inner shrink-0 ${dosen.color}`}>
          {dosen.inisial}
        </div>
        <div>
          <h3 className="font-bold text-[#405a5c] leading-tight mb-1">{dosen.nama}</h3>
          <p className="text-[10px] font-extrabold text-[#5f7e7b] tracking-widest uppercase">
            {dosen.fakultas}
          </p>
        </div>
      </div>

      {/* Keahlian / Topik */}
      <div className="mb-6 flex-1">
        <p className="text-xs text-[#405a5c]/55 mb-2 font-medium">Spesialisasi:</p>
        <div className="flex flex-wrap gap-2">
          {dosen.keahlian.map((skill, idx) => (
            <span key={idx} className="px-2 py-1 bg-[#f0efe6] text-[#405a5c]/75 border border-[#c3c1af]/50 text-[10px] font-bold rounded-md">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Tombol Aksi */}
      <Link to={`/mahasiswa/booking?dosenId=${dosen.id}`} className="w-full py-2.5 bg-white border-2 border-[#c3c1af]/60 hover:border-[#405a5c] text-[#405a5c] text-sm font-bold rounded-xl text-center transition-colors">
        Ajukan Bimbingan
      </Link>
    </div>
  );
}
