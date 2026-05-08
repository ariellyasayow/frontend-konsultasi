import React from "react";
import { useClerk } from "@clerk/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { logoutEverywhere } from "../utils/logout";

export default function SidebarDosen() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useClerk();
  const { logout } = useAppContext();

  const getMenuClass = (path) => {
    return location.pathname.includes(path)
      ? "flex items-center gap-3 px-4 py-3 bg-[#405a5c] text-white font-semibold rounded-xl transition-colors shadow-sm"
      : "flex items-center gap-3 px-4 py-3 text-[#405a5c]/65 hover:text-[#405a5c] hover:bg-[#f0efe6] font-medium rounded-xl transition-colors";
  };

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar dari sesi ini?")) {
      logoutEverywhere({ logout, signOut, navigate });
    }
  };

  return (
    <aside className="w-64 bg-white h-screen sticky top-0 flex flex-col border-r border-[#c3c1af]/50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <nav className="flex-1 px-6 py-8 space-y-2">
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

      <div className="p-4 border-t border-[#c3c1af]/50 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 font-bold rounded-xl transition-colors group"
        >
          <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
          </svg>
          Keluar Akun
        </button>
      </div>
    </aside>
  );
}
