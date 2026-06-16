"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Reset dulu semua elemen
    document.querySelectorAll(".reveal").forEach(el => {
      el.classList.remove("visible");
    });

    // Tunggu sebentar lalu observe
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.querySelectorAll(".skill-fill").forEach((bar: any) => {
              if (bar.dataset.width) bar.style.width = bar.dataset.width + "%";
            });
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]); // re-run setiap ganti halaman

  return null;
}