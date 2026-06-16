"use client";

import { useState } from "react";
import Link from "next/link";

const contactLinks = [
  {
    href: "https://wa.me/6281234567890",
    target: "_blank",
    color: "#25D366",
    bg: "rgba(37,211,102,0.12)",
    icon: "💬",
    label: "WhatsApp · Paling Cepat",
    title: "+62 812-3456-7890",
    desc: "Kirim pesan kapan saja",
    wide: true,
  },
  {
    href: "tel:+6281234567890",
    color: "#00d9ff",
    bg: "rgba(0,217,255,0.12)",
    icon: "📞",
    label: "Telepon",
    title: "+62 812-3456-7890",
    desc: "Senin–Sabtu, 09.00–21.00",
  },
  {
    href: "https://instagram.com/fawazridhof",
    target: "_blank",
    color: "#E1306C",
    bg: "rgba(225,48,108,0.12)",
    icon: "📸",
    label: "Instagram",
    title: "@fawazridhof",
    desc: "Update & behind the scenes",
  },
  {
    href: "https://facebook.com/fawazridhof",
    target: "_blank",
    color: "#1877F2",
    bg: "rgba(24,119,242,0.12)",
    icon: "📘",
    label: "Facebook",
    title: "Fawaz Ridho Firdaus",
    desc: "Connect dengan saya",
  },
  {
    href: "mailto:fawaz@email.com",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.12)",
    icon: "✉️",
    label: "Email",
    title: "fawaz@email.com",
    desc: "Untuk urusan formal",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setToast(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setToast(false), 4000);
  }

  return (
    <>
      <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <div className="section-tag mb-5 mx-auto w-fit">
              ✉ GET IN TOUCH
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
              My <span className="gradient-text">Contact</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">

            {/* Contact Cards */}
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4 reveal">
              {contactLinks.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.target}
                  rel={c.target ? "noopener noreferrer" : undefined}
                  className={`contact-card ${c.wide ? "sm:col-span-2" : ""}`}
                  style={{ "--cc": c.color } as React.CSSProperties}
                >
                  {c.wide ? (
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ background: c.bg, color: c.color }}>
                        {c.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">{c.label}</div>
                        <div className="font-bold text-lg truncate">{c.title}</div>
                        <div className="text-sm text-gray-400">{c.desc}</div>
                      </div>
                      <span className="text-gray-500">↗</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4"
                        style={{ background: c.bg, color: c.color }}>
                        {c.icon}
                      </div>
                      <div className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">{c.label}</div>
                      <div className="font-bold mb-1 break-all">{c.title}</div>
                      <div className="text-sm text-gray-400">{c.desc}</div>
                    </>
                  )}
                </a>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 reveal" style={{ transitionDelay: "0.15s" }}>
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8">
                <h3 className="text-xl font-bold mb-1">Kirim Pesan</h3>
                <p className="text-sm text-gray-500 mb-6">Isi form di bawah, saya balas via email.</p>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 block">Nama</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50 focus:bg-white/[0.07] transition-colors"
                      placeholder="Nama lengkap kamu"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50 focus:bg-white/[0.07] transition-colors"
                      placeholder="email@kamu.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 block">Pesan</label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50 focus:bg-white/[0.07] transition-colors resize-none"
                      placeholder="Ceritakan ide atau proyekmu..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    ✉ Kirim Pesan
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Toast */}
      <div className={`fixed bottom-6 right-6 z-[100] glass rounded-2xl px-5 py-4 flex items-center gap-3 max-w-sm transition-transform duration-500 ${toast ? "translate-y-0" : "translate-y-[120%]"}`}>
        <div className="w-9 h-9 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-lg">
          ✓
        </div>
        <div>
          <div className="font-semibold text-sm">Pesan terkirim, {form.name.split(" ")[0] || "kamu"}!</div>
          <div className="text-xs text-gray-400">Saya akan segera membalas email kamu.</div>
        </div>
      </div>
    </>
  );
}