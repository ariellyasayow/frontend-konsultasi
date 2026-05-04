import React from "react";
import { Outlet } from "react-router-dom";
import SidebarMahasiswa from "./SidebarMahasiswa";

export default function LayoutMahasiswa() {
  return (
    <div className="flex min-h-screen bg-[#f0efe6]">
      {/* Sidebar statis di kiri */}
      <SidebarMahasiswa />
      {/* Konten yang berubah-ubah di kanan (Dashboard / Booking / Riwayat) */}
      <main className="flex-1 flex flex-col min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
