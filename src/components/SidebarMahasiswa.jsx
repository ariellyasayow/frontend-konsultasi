import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function SidebarMahasiswa() {
  const location = useLocation(); // Untuk mendeteksi URL aktif

  // Fungsi kecil untuk menentukan warna menu aktif
  const getMenuClass = (path) => {
    return location.pathname.includes(path)
      ? "flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 font-semibold rounded-xl transition-colors"
      : "flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-slate-800 hover:bg-gray-100 font-medium rounded-xl transition-colors";
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-50 border-r border-gray-200 px-6 py-8 h-full">
      <nav className="flex-1 space-y-2">
        <Link to="/mahasiswa/dashboard" className={getMenuClass("/dashboard")}>
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
           Dashboard
        </Link>
        <Link to="/mahasiswa/booking" className={getMenuClass("/booking")}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          Pengajuan
        </Link>
        <Link to="/mahasiswa/riwayat" className={getMenuClass("/riwayat")}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Riwayat
        </Link>
      </nav>

      {/* Action Bawah */}
      <div className="mt-8 space-y-3">
        <Link to="/mahasiswa/booking">
          <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            Konsultasi Baru
          </button>
        </Link>
      </div>
    </aside>
  );
}