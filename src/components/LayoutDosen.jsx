import React from "react";
import { Outlet } from "react-router-dom";
import SidebarDosen from "./SidebarDosen";

export default function LayoutDosen() {
  return (
    <div className="flex min-h-screen bg-[#f0efe6]">
      <SidebarDosen />
      <main className="flex-1 flex flex-col min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
