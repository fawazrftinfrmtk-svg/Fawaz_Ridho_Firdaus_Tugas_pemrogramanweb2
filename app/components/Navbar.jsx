"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="max-w-7xl mx-auto glass rounded-2xl px-5 py-3 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-black font-bold text-lg group-hover:scale-110 transition-transform">
            F
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-base tracking-tight">
              Fawaz Ridho
            </span>
            <span className="text-[10px] text-gray-500 font-mono">
              developer portfolio
            </span>
          </div>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right section */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="status-dot"></span>
            <span className="font-mono">Available</span>
          </div>
          <Link href="/contact" className="btn-primary !py-2.5 !px-5 !text-sm">
            ✉ Hubungi Saya
          </Link>
        </div>

        {/* Mobile button */}
        <button
          id="menuBtn"
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg glass"
        >
          ☰
        </button>

      </div>
    </nav>
  );
}