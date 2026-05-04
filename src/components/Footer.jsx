import React from "react";
import { useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();

  // Sembunyikan footer global jika berada di halaman login
  if (location.pathname === "/login" || location.pathname === "/") {
    return null;
  }

  return (
    <footer className="bg-white border-t border-[#c3c1af]/50 py-6 px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-[#405a5c]/60">
      
      {/* Copyright */}
      <div className="flex items-center gap-2">
        <span className="font-bold text-[#405a5c] text-sm">KonsultasiApp</span>
        <span>© 2026 Universitas Klabat (Unklab). Seluruh hak cipta dilindungi.</span>
      </div>
      
      {/* Link Eksternal */}
      <div className="flex gap-6">
        <a href="#" className="hover:text-[#405a5c] hover:underline transition-all">Kebijakan Privasi</a>
        <a href="#" className="hover:text-[#405a5c] hover:underline transition-all">Syarat Layanan</a>
        <a href="#" className="hover:text-[#405a5c] hover:underline transition-all">Direktori Fakultas</a>
        <a href="#" className="hover:text-[#405a5c] hover:underline transition-all">Hubungi Bantuan</a>
      </div>

    </footer>
  );
}
