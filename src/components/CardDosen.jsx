import React from "react";
import { Link } from "react-router-dom";

export default function CardDosen({ dosen }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all flex flex-col">
      
      {/* Header Kartu: Profil Dosen */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-inner shrink-0 ${dosen.color}`}>
          {dosen.inisial}
        </div>
        <div>
          <h3 className="font-bold text-[#0B1B3D] leading-tight mb-1">{dosen.nama}</h3>
          <p className="text-[10px] font-extrabold text-blue-600 tracking-widest uppercase">
            {dosen.fakultas}
          </p>
        </div>
      </div>

      {/* Keahlian / Topik */}
      <div className="mb-6 flex-1">
        <p className="text-xs text-gray-500 mb-2 font-medium">Spesialisasi:</p>
        <div className="flex flex-wrap gap-2">
          {dosen.keahlian.map((skill, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-50 text-slate-600 border border-gray-200 text-[10px] font-bold rounded-md">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Tombol Aksi */}
      <Link to="/mahasiswa/booking" className="w-full py-2.5 bg-white border-2 border-gray-100 hover:border-[#0B1B3D] text-[#0B1B3D] text-sm font-bold rounded-xl text-center transition-colors">
        Ajukan Bimbingan
      </Link>
    </div>
  );
}