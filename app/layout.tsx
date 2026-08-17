import type { Metadata } from "next";
import "./globals.css";
import { satoshi } from "./fonts";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export const metadata: Metadata = {
  title: "L2 Dashboard",
  description: "L2 Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={satoshi.variable}>
      <body>
        <Navbar />

        <div className="flex">
          <Sidebar />

          <main className="h-screen flex-1 pt-(--navbar-height) lg:pl-(--sidebar-width) overflow-hidden">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}