"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function TypingEffect() {
  const pathname = usePathname();

  useEffect(() => {
    const el = document.getElementById("typedText");
    if (!el) return;

    const roles = [
      "Full Stack Developer",
      "IoT Engineer",
      "Laravel Enthusiast",
      "Flutter Developer",
      "Problem Solver",
    ];

    let roleIdx = 0, charIdx = 0, deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    function typeLoop() {
      const current = roles[roleIdx];
      if (!deleting) {
        el!.textContent = current.slice(0, charIdx++);
        if (charIdx > current.length) {
          deleting = true;
          timer = setTimeout(typeLoop, 1800);
          return;
        }
      } else {
        el!.textContent = current.slice(0, charIdx--);
        if (charIdx < 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          charIdx = 0;
        }
      }
      timer = setTimeout(typeLoop, deleting ? 50 : 110);
    }

    typeLoop();
    return () => clearTimeout(timer); // cleanup saat pindah halaman
  }, [pathname]); // re-run setiap balik ke home

  return null;
}