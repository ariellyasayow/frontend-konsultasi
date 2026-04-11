import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function SidebarDosen() {
  const location = useLocation();

  const getMenuClass = (path) => {
    return location.pathname.includes(path)
      ? "flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 font-semibold rounded-xl transition-colors"
      : "flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-slate-800 hover:bg-gray-100 font-medium rounded-xl transition-colors";
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-50 border-r border-gray-200 px-6 py-8 h-full">
      <nav className="flex-1 space-y-2">
        <Link to="/dosen/dashboard" className={getMenuClass("/dashboard")}>
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
           Antrean (Dashboard)
        </Link>
        <Link to="/dosen/jadwal" className={getMenuClass("/jadwal")}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          Atur Jadwal
        </Link>
        <Link to="/dosen/riwayat" className={getMenuClass("/riwayat")}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
          Riwayat Sesi
        </Link>
      </nav>
    </aside>
  );
}