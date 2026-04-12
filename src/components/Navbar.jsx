import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom"; // Tambah Link
import { currentUser } from "../data/mockData";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const notifications = [
    { id: 1, title: "Sesi Disetujui", message: "Prof. Injilio menyetujui jadwal Anda pada 16 Okt.", time: "2 jam lalu", read: false },
    { id: 2, title: "Pengingat Bimbingan", message: "Jangan lupa unggah kuesioner ke Drive.", time: "1 hari lalu", read: true },
    { id: 3, title: "Sistem Update", message: "Fitur unduh laporan telah tersedia.", time: "3 hari lalu", read: true },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (location.pathname === "/login" || location.pathname === "/") {
    return null; 
  }

  const handleKeRiwayat = () => {
    setIsNotifOpen(false);
    navigate("/mahasiswa/riwayat");
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 h-20 flex items-center justify-between px-6 lg:px-10 z-40 sticky top-0">
      
      {/* KIRI - Logo Aplikasi (Pindahan dari Sidebar) */}
      <Link to="/mahasiswa/dashboard" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-[#0B1B3D] group-hover:bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm transition-colors">
          K
        </div>
        <span className="font-extrabold text-xl text-[#0B1B3D] tracking-tight">
          Konsultasi<span className="text-blue-600">App</span>
        </span>
      </Link>
      
      {/* KANAN - Profil & Notifikasi */}
      <div className="flex items-center gap-5">
        
        {/* WADAH NOTIFIKASI */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className={`p-2.5 transition-colors relative rounded-full ${isNotifOpen ? 'bg-blue-50 text-blue-600' : 'text-gray-400 hover:bg-gray-50 hover:text-blue-600'}`}
          >
            {notifications.some(n => !n.read) && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            )}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
          </button>

          {/* DROPDOWN KOTAK NOTIFIKASI */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden animate-fade-in-up">
              <div className="bg-slate-50 p-4 border-b border-gray-100 flex justify-between items-center">
                <h4 className="text-sm font-black text-[#0B1B3D]">Notifikasi</h4>
                <button className="text-[10px] font-bold text-blue-600 hover:underline">Tandai dibaca</button>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${!notif.read ? 'bg-blue-50/40' : ''}`}>
                    <div className="flex justify-between items-start mb-1">
                      <h5 className={`text-xs font-bold ${!notif.read ? 'text-blue-700' : 'text-slate-600'}`}>{notif.title}</h5>
                      <span className="text-[9px] font-bold text-gray-400 whitespace-nowrap ml-2">{notif.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{notif.message}</p>
                  </div>
                ))}
              </div>
              <div 
                onClick={handleKeRiwayat}
                className="p-3 text-center border-t border-gray-100 bg-slate-50 hover:bg-gray-100 cursor-pointer transition-colors group"
              >
                <span className="text-xs font-bold text-blue-600 group-hover:text-blue-800 transition-colors">
                  Lihat Semua Riwayat →
                </span>
              </div>
            </div>
          )}
        </div>
        
        <div className="h-8 w-px bg-gray-200"></div>
        
        {/* INFO USER */}
        <div className="flex items-center gap-3 cursor-pointer group pl-1">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{currentUser.name}</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{currentUser.major}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#0B1B3D] text-white border border-gray-200 shadow-sm flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-105">
            {currentUser.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
          </div>
        </div>

      </div>
    </header>
  );
}