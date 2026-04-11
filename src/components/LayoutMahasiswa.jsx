import React from "react";
import { Outlet } from "react-router-dom";
import SidebarMahasiswa from "./SidebarMahasiswa";

export default function LayoutMahasiswa() {
  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-80px)] font-sans text-slate-800">
      {/* Sidebar statis di kiri */}
      <SidebarMahasiswa />
      {/* Konten yang berubah-ubah di kanan (Dashboard / Booking / Riwayat) */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
