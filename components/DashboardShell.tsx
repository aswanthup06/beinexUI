"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

import { DashboardProvider } from "../app/context/DashboardContext";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <DashboardProvider>
      <Navbar
        sidebarOpen={sidebarOpen}
        onMenuClick={() =>
          setSidebarOpen((prev) => !prev)
        }
      />

      <div className="flex">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="h-screen flex-1 overflow-hidden pt-(--navbar-height) lg:pl-(--sidebar-width)">
          {children}
        </main>
      </div>
    </DashboardProvider>
  );
}