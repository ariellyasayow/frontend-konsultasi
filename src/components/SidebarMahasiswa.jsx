import React from "react";
import { useClerk } from "@clerk/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { logoutEverywhere } from "../utils/logout";

export default function SidebarMahasiswa() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useClerk();
  const { logout } = useAppContext();

  const menuItems = [
    { 
      name: "Dashboard", 
      path: "/mahasiswa/dashboard", 
      icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" 
    },
    { 
      name: "Status Pengajuan", 
      path: "/mahasiswa/status", 
      icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
    },
    { 
      name: "Riwayat", 
      path: "/mahasiswa/riwayat", 
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
    },
  ];

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar dari sesi ini?")) {
      logoutEverywhere({ logout, signOut, navigate });
    }
  };

  return (
    <aside className="w-64 bg-white h-screen sticky top-0 flex flex-col border-r border-[#c3c1af]/50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      
      {/* Navigasi Utama - Ditambahkan padding-top (pt-8) agar tidak mepet karena logo dihapus */}
      <nav className="flex-1 px-4 pt-8 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname.includes(item.path);
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                isActive 
                  ? "bg-[#405a5c] text-white shadow-sm" 
                  : "text-[#405a5c]/65 hover:bg-[#f0efe6] hover:text-[#405a5c]" 
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
              </svg>
              {item.name}
            </Link>
          );
        })}

        {/* Pemisah UI */}
        <div className="pt-6 mt-6 border-t border-[#c3c1af]/50">
          {/* Tombol Call to Action (Konsultasi Baru) */}
          <Link 
            to="/mahasiswa/booking" 
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            Konsultasi Baru
          </Link>
        </div>
      </nav>

      {/* Tombol Logout */}
      <div className="p-4 border-t border-[#c3c1af]/50 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-[#405a5c]/65 hover:bg-[#f0efe6] hover:text-[#405a5c] font-bold rounded-xl transition-colors group"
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
