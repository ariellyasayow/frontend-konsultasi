import React from "react";
import { useClerk } from "@clerk/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { logoutEverywhere } from "../utils/logout";

export default function SidebarAdmin() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useClerk();
  const { logout } = useAppContext();

  const getMenuClass = (path) =>
    location.pathname.includes(path)
      ? "flex items-center gap-3 px-4 py-3 bg-[#405a5c] text-white font-semibold rounded-xl transition-colors shadow-sm"
      : "flex items-center gap-3 px-4 py-3 text-[#405a5c]/65 hover:text-[#405a5c] hover:bg-[#f0efe6] font-medium rounded-xl transition-colors";

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar dari sesi admin?")) {
      logoutEverywhere({ logout, signOut, navigate });
    }
  };

  return (
    <aside className="w-64 bg-white h-screen sticky top-0 flex flex-col border-r border-[#c3c1af]/50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <nav className="flex-1 px-6 py-8 space-y-2">
        <Link to="/admin/dashboard" className={getMenuClass("/dashboard")}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
          </svg>
          Dashboard Admin
        </Link>
        <Link to="/admin/akun" className={getMenuClass("/akun")}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m0-4a4 4 0 100-8 4 4 0 000 8zm8 0a4 4 0 100-8 4 4 0 000 8z"></path>
          </svg>
          Kelola Akun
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
          Keluar Admin
        </button>
      </div>
    </aside>
  );
}
