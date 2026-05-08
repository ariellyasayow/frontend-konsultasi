import React, { useState, useRef, useEffect } from "react";
import { useClerk } from "@clerk/react";
import { useLocation, useNavigate, Link } from "react-router-dom"; // Tambah Link
import { useAppContext } from "../context/AppContext";
import { logoutEverywhere } from "../utils/logout";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useClerk();
  const { bookings, lecturers, students, currentUser, currentDosen, currentAdmin, logout } = useAppContext();
  const isAdminView = location.pathname.startsWith("/admin");
  const isDosenView = location.pathname.startsWith("/dosen");
  const profile = isAdminView ? currentAdmin : isDosenView ? currentDosen : currentUser;
  const profileRoleLabel = isAdminView
    ? "Administrator Sistem"
    : profile?.major || "Dosen Pembimbing";
  
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const notifications = bookings
    .slice()
    .sort((a, b) => (b.submitted_at || b.booking_time || 0) - (a.submitted_at || a.booking_time || 0))
    .slice(0, 4)
    .map((booking) => {
      const dosen = lecturers.find((item) => item.id === booking.lecturer_id);
      const mahasiswa = students.find((item) => item.id === booking.student_id);
      const tanggal = new Date(booking.booking_time).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
      });

      if (isAdminView) {
        return {
          id: booking.id,
          title: `Booking ${booking.status}`,
          message: `${mahasiswa?.name || "Mahasiswa"} dengan ${dosen?.name || "Dosen"} - ${booking.topic}`,
          time: tanggal,
          read: booking.status !== "Menunggu Konfirmasi",
        };
      }

      if (isDosenView) {
        return {
          id: booking.id,
          title: booking.status === "Menunggu Konfirmasi" ? "Pengajuan Baru" : `Status: ${booking.status}`,
          message: `${mahasiswa?.name || "Mahasiswa"} mengajukan topik "${booking.topic}" untuk ${tanggal}.`,
          time: tanggal,
          read: booking.status !== "Menunggu Konfirmasi",
        };
      }

      return {
        id: booking.id,
        title: `Pengajuan ${booking.status}`,
        message: `${dosen?.name || "Dosen"} • ${booking.topic}`,
        time: tanggal,
        read: !["Menunggu Konfirmasi", "Disetujui"].includes(booking.status),
      };
    });

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (location.pathname === "/login" || location.pathname === "/") {
    return null; 
  }

  if (!profile) {
    return null;
  }

  const handleKeRiwayat = () => {
    setIsNotifOpen(false);
    navigate(isAdminView ? "/admin/akun" : isDosenView ? "/dosen/riwayat" : "/mahasiswa/riwayat");
  };

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar dari sesi ini?")) {
      setIsProfileOpen(false);
      logoutEverywhere({ logout, signOut, navigate });
    }
  };

  return (
    <header className="bg-white/85 backdrop-blur-md border-b border-[#c3c1af]/50 h-20 flex items-center justify-between px-6 lg:px-10 z-40 sticky top-0">
      
      {/* KIRI - Logo Aplikasi (Pindahan dari Sidebar) */}
      <Link to={isAdminView ? "/admin/dashboard" : isDosenView ? "/dosen/dashboard" : "/mahasiswa/dashboard"} className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-[#405a5c] group-hover:bg-[#5f7e7b] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm transition-colors">
          K
        </div>
        <span className="font-extrabold text-xl text-[#405a5c] tracking-tight">
          Konsultasi<span className="text-[#5f7e7b]">App</span>
        </span>
      </Link>
      
      {/* KANAN - Profil & Notifikasi */}
      <div className="flex items-center gap-5">
        
        {/* WADAH NOTIFIKASI */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className={`p-2.5 transition-colors relative rounded-full ${isNotifOpen ? 'bg-[#5f7e7b]/10 text-[#405a5c]' : 'text-[#405a5c]/45 hover:bg-[#f0efe6] hover:text-[#405a5c]'}`}
          >
            {notifications.some(n => !n.read) && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            )}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
          </button>

          {/* DROPDOWN KOTAK NOTIFIKASI */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden animate-fade-in-up">
              <div className="bg-[#f0efe6] p-4 border-b border-[#c3c1af]/50 flex justify-between items-center">
                <h4 className="text-sm font-black text-[#405a5c]">Notifikasi</h4>
                <button className="text-[10px] font-bold text-[#5f7e7b] hover:underline">Tandai dibaca</button>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div key={notif.id} className={`p-4 border-b border-[#c3c1af]/20 hover:bg-[#f0efe6] cursor-pointer transition-colors ${!notif.read ? 'bg-[#5f7e7b]/10' : ''}`}>
                      <div className="flex justify-between items-start mb-1">
                        <h5 className={`text-xs font-bold ${!notif.read ? 'text-[#405a5c]' : 'text-[#405a5c]/75'}`}>{notif.title}</h5>
                        <span className="text-[9px] font-bold text-gray-400 whitespace-nowrap ml-2">{notif.time}</span>
                      </div>
                      <p className="text-xs text-[#405a5c]/60 leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-xs font-bold text-[#405a5c]/55">Belum ada notifikasi booking.</p>
                  </div>
                )}
              </div>
              <div 
                onClick={handleKeRiwayat}
                className="p-3 text-center border-t border-[#c3c1af]/50 bg-[#f0efe6] hover:bg-[#c3c1af]/30 cursor-pointer transition-colors group"
              >
                <span className="text-xs font-bold text-[#5f7e7b] group-hover:text-[#405a5c] transition-colors">
                  Lihat Semua Riwayat →
                </span>
              </div>
            </div>
          )}
        </div>
        
        <div className="h-8 w-px bg-[#c3c1af]/70"></div>
        
        {/* INFO USER */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
            className={`flex items-center gap-3 cursor-pointer group pl-1 rounded-xl transition-all ${
              isProfileOpen ? "bg-[#f0efe6] pr-2" : "hover:bg-[#f0efe6] pr-2"
            }`}
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-[#405a5c] group-hover:text-[#5f7e7b] transition-colors">{profile.name}</p>
              <p className="text-[10px] text-[#405a5c]/55 font-bold uppercase tracking-wider">{profileRoleLabel}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#405a5c] text-white border border-[#c3c1af]/70 shadow-sm flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-105">
              {profile.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
            </div>
            <svg className={`w-4 h-4 text-[#405a5c]/60 transition-transform ${isProfileOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-72 bg-white rounded-xl shadow-lg border border-[#c3c1af]/40 overflow-hidden z-50 animate-fade-in-up">
              <div className="p-4 bg-[#f0efe6]/70">
                <p className="text-sm font-black text-[#405a5c] leading-tight">{profile.name}</p>
                <p className="text-[10px] text-[#5f7e7b] font-bold uppercase tracking-wider mt-1">
                  {profileRoleLabel}
                </p>
              </div>

              <div className="h-px bg-[#c3c1af]/50"></div>

              <div className="p-2">
                <Link
                  to={isAdminView ? "/admin/akun" : isDosenView ? "/dosen/pengaturan" : "/mahasiswa/pengaturan"}
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-[#405a5c] hover:bg-[#f0efe6] rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4 text-[#405a5c]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  {isAdminView ? "Kelola Akun" : "Pengaturan Akun"}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                  </svg>
                  Keluar
                </button>
              </div>
            </div>
          )}
          </div>

      </div>
    </header>
  );
}
