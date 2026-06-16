"use client";

import { FaHtml5, FaUniversity, FaMapMarkerAlt } from "react-icons/fa";
import { SiLaravel, SiFlutter, SiArduino, SiMysql } from "react-icons/si";

export default function About() {
  const skills = [
    { label: "Laravel / PHP", percent: 90, color: "text-red-400", icon: SiLaravel },
    { label: "Flutter / Dart", percent: 85, color: "text-blue-400", icon: SiFlutter },
    { label: "IoT (Arduino / ESP32)", percent: 80, color: "text-green-400", icon: SiArduino },
    { label: "Database (MySQL)", percent: 85, color: "text-yellow-400", icon: SiMysql },
    { label: "HTML / CSS / JS", percent: 88, color: "text-yellow-300", icon: FaHtml5 },
  ];

  const services = [
    {
      icon: "🌐",
      border: "hover:border-cyan-400/30",
      title: "Web Dev",
      desc: "Aplikasi web full-stack dengan Laravel & modern UI.",
    },
    {
      icon: "📱",
      border: "hover:border-purple-400/30",
      title: "Mobile App",
      desc: "Aplikasi Android/iOS cross-platform dengan Flutter.",
    },
    {
      icon: "📡",
      border: "hover:border-green-400/30",
      title: "IoT Systems",
      desc: "Perangkat pintar berbasis sensor, mikrokontroler & cloud.",
    },
  ];

  const info = [
    { label: "Nama", value: "Fawaz Ridho Firdaus" },
    { label: "Study", value: "S1 Teknik Informatika" },
    { label: "Universitas", value: "Universitas Teknologi Bandung" },
    { label: "Lokasi", value: "Indonesia" },
    { label: "Status", value: "Open to Work" },
  ];

  return (
    <section id="about" className="relative py-24 px-4 z-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">

        {/* LEFT */}
        <div className="lg:col-span-5 space-y-6">

          {/* Profile Card */}
          <div className="glass p-6 rounded-2xl space-y-5">

            {/* Avatar + nama */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-black font-bold text-xl">
                  FR
                </div>
                <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-[#0c0c1c] rounded-full flex items-center justify-center text-[9px] text-white">✓</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Fawaz Ridho Firdaus</h3>
                <p className="text-sm text-cyan-400 font-mono">Full Stack Developer</p>
              </div>
            </div>

            {/* Info list */}
            <div className="space-y-3 pt-4 border-t border-white/5">
              {info.map((item) => (
                <div key={item.label} className="flex items-start gap-3 text-sm">
                  <span className="text-gray-500 w-24 shrink-0">{item.label}</span>
                  <span className="text-white/80 font-medium">
                    {item.label === "Status" ? (
                      <span className="flex items-center gap-1.5">
                        <span className="status-dot !w-2 !h-2"></span>
                        {item.value}
                      </span>
                    ) : item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5 text-center">
              <div>
                <div className="text-2xl font-bold gradient-text">3+</div>
                <div className="text-[10px] text-gray-500 font-mono mt-1">PROYEK</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">15+</div>
                <div className="text-[10px] text-gray-500 font-mono mt-1">TEKNOLOGI</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">100%</div>
                <div className="text-[10px] text-gray-500 font-mono mt-1">DEDIKASI</div>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-7 space-y-10">

          {/* SKILLS */}
          <div>
            <h3 className="text-lg font-bold mb-5 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-transparent"></span>
              Skills
            </h3>
            <div className="space-y-5">
              {skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div key={skill.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className={`flex items-center gap-2 ${skill.color}`}>
                        <Icon /> {skill.label}
                      </span>
                      <span className="text-gray-400 font-mono">{skill.percent}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SERVICES */}
          <div className="grid sm:grid-cols-3 gap-4">
            {services.map((s) => (
              <div
                key={s.title}
                className={`p-5 rounded-xl glass border border-white/5 transition-all ${s.border} hover:-translate-y-1`}
              >
                <div className="text-2xl mb-3">{s.icon}</div>
                <h4 className="font-semibold mb-1">{s.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}