import React from "react";
import { Outlet } from "react-router-dom";
import SidebarDosen from "./SidebarDosen";

export default function LayoutDosen() {
  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-80px)] font-sans text-slate-800">
      <SidebarDosen />
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}