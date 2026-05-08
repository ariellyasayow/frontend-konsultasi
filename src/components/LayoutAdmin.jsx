import React from "react";
import { Outlet } from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";

export default function LayoutAdmin() {
  return (
    <div className="flex min-h-screen bg-[#f0efe6]">
      <SidebarAdmin />
      <main className="flex-1 flex flex-col min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
