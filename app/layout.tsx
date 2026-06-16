import "./globals.css";
import { ReactNode } from "react";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import CursorGlow from "./components/CursorGlow";
import ScrollReveal from "./components/ScrollReveal";
import TypingEffect from "./components/TypingEffect";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
      <body className="relative bg-[#050510] text-white overflow-x-hidden">

        {/* BACKGROUND*/}
        <div className="fixed inset-0 z-0">
          <Background />
        </div>

        {/* CURSOR EFFECT */}
        <div className="fixed inset-0 z-10 pointer-events-none">
          <CursorGlow />
        </div>

        {/* NAVBAR */}
        <div className="relative z-50">
          <Navbar />
        </div>

        {/* JS EFFECTS */}
        <ScrollReveal />
        <TypingEffect />

        {/* PAGE CONTENT */}
        <main className="relative z-20">
          {children}
        </main>

      </body>
    </html>
  );
}