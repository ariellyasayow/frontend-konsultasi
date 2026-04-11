import React from "react";
import { Link } from "react-router-dom";

export default function CardAntrean({ mhs }) {
  const isMendesak = mhs.status === "mendesak";
  const borderColor = isMendesak ? "border-l-red-600" : "border-l-teal-600";
  const scoreColor = isMendesak ? "text-red-600" : "text-[#0B1B3D]";
  const badgeBg = isMendesak ? "bg-red-100 text-red-700" : mhs.skor > 80 ? "bg-teal-100 text-teal-800" : mhs.skor > 60 ? "bg-orange-100 text-orange-800" : "bg-yellow-100 text-yellow-800";
  const barColor = isMendesak ? "bg-red-600" : "bg-teal-600";

  return (
    <div className={`bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex flex-col md:flex-row items-stretch border-l-4 ${borderColor} overflow-hidden group`}>
      
      {/* Kolom Kiri: SKOR */}
      <div className="w-full md:w-28 flex flex-col items-center justify-center py-6 border-b md:border-b-0 md:border-r border-gray-100 shrink-0">
        <span className={`text-4xl font-black ${scoreColor} leading-none mb-1`}>{mhs.skor}</span>
        <span className={`text-[9px] font-bold tracking-widest uppercase ${isMendesak ? 'text-red-500' : 'text-teal-600'}`}>
          {isMendesak ? 'Mendesak' : 'Skor'}
        </span>
      </div>

      {/* Kolom Tengah: Info Utama */}
      <div className="flex-1 p-5 lg:p-6 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-2">
          <Link to="/dosen/detail-pengajuan" className="group-hover:text-teal-700 transition-colors flex items-center gap-2">
            <h3 className="font-bold text-[#0B1B3D] text-lg hover:underline">{mhs.nama}</h3>
            <svg className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:text-teal-600 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </Link>
          <span className={`px-2.5 py-0.5 text-[9px] font-extrabold rounded-full tracking-wide ${badgeBg}`}>
            {mhs.tahap}
          </span>
        </div>
        <Link to="/dosen/detail-pengajuan">
          <p className="text-sm font-semibold text-slate-700 mb-1.5 hover:text-teal-700 transition-colors cursor-pointer">{mhs.topik}</p>
        </Link>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
          {mhs.catatan}
        </p>
      </div>

      {/* Kolom Kanan: Progress & Aksi */}
      <div className="flex flex-col sm:flex-row items-center gap-6 p-5 lg:p-6 bg-slate-50/50 md:bg-transparent border-t md:border-t-0 border-gray-100 shrink-0">
        <div className="hidden lg:block w-32">
          <p className="text-[9px] font-bold text-gray-400 tracking-wider uppercase mb-1.5 text-center">Progres Tesis</p>
          <div className="w-full h-1 bg-gray-200 rounded-full mb-1.5">
            <div className={`h-1 rounded-full ${barColor}`} style={{ width: `${mhs.progress}%` }}></div>
          </div>
          <p className={`text-[10px] font-bold text-center ${isMendesak ? 'text-red-600' : 'text-slate-700'}`}>
            {isMendesak ? `Terhenti (${mhs.progress}%)` : `${mhs.progress}% Selesai`}
          </p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          {isMendesak ? (
            <>
              <button className="flex-1 sm:flex-none px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-lg transition-colors">Arsip</button>
              <button className="flex-1 sm:flex-none px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-bold rounded-lg transition-colors">Log</button>
            </>
          ) : (
            <>
              <button className="flex-1 sm:flex-none px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition-colors">Tolak</button>
              <button className="flex-1 sm:flex-none px-5 py-2.5 bg-[#0B1B3D] hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors">Terima</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}