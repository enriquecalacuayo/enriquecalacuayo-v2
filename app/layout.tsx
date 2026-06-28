import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import TerminalNavbar from "@/components/TerminalNavbar";
import SiteFooter from "@/components/SiteFooter";
import Bezel from "@/components/Bezel";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Enrique Calacuayo — Hardware & Software Engineer",
  description:
    "Hardware and software engineer building PCBs, embedded firmware, and full-stack operational systems — plus a coffee business on the side.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${mono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Bezel />
        <div id="root-content" className="flex flex-col min-h-screen">
          <TerminalNavbar />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
