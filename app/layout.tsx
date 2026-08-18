import type { Metadata } from "next";
import "./globals.css";
import { satoshi } from "./fonts";
import DashboardShell from "../components/DashboardShell";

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
    <html
      lang="en"
      className={satoshi.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <DashboardShell>{children}</DashboardShell>
      </body>
    </html>
  );
}