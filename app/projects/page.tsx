import Link from "next/link";

const projects = [
  {
    id: 1,
    category: "Web App · 2024",
    categoryColor: "text-red-400",
    badge: "⭐ Featured",
    title: "Sistem Manajemen UMKM",
    desc: "Dashboard all-in-one untuk UMKM — kelola produk, catat transaksi, pantau stok, dan ekspor laporan PDF. Semua dalam satu platform.",
    tags: ["Laravel 11", "PHP", "MySQL", "Bootstrap"],
    status: "Selesai",
    visual: "laravel",
  },
  {
    id: 2,
    category: "Mobile App · 2024",
    categoryColor: "text-blue-400",
    badge: "📱 Android & iOS",
    title: "Aplikasi UMKM Mobile",
    desc: "Versi mobile yang bisa kerja offline, scan barcode, dan kirim notifikasi stok langsung ke smartphone pemilik toko.",
    tags: ["Flutter", "Dart", "Firebase", "Barcode"],
    status: "Selesai",
    visual: "flutter",
  },
  {
    id: 3,
    category: "IoT Project · 2024",
    categoryColor: "text-green-400",
    badge: "🔧 Hardware + Cloud",
    title: "Smart Trash Bin IoT",
    desc: "Tempat sampah pintar yang buka otomatis, pantau kapasitas real-time, dan kirim notifikasi saat penuh. Ideal untuk area publik.",
    tags: ["ESP32", "HC-SR04", "Servo Motor", "Blynk"],
    status: "Selesai",
    visual: "iot",
  },
];

function LaravelVisual() {
  return (
    <div className="pv-base pv-laravel">
      <div className="browser-mock">
        <div className="browser-bar">
          <div className="browser-dot bg-red-400"></div>
          <div className="browser-dot bg-yellow-400"></div>
          <div className="browser-dot bg-green-400"></div>
          <div className="ml-3 flex-1 h-3 bg-white/5 rounded text-[8px] text-gray-400 px-2 flex items-center font-mono">
            umkm-dashboard.test
          </div>
        </div>
        <div className="p-3 bg-gradient-to-b from-[#1a0f10] to-[#0f0808]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[9px] font-bold text-white">UMKM Dashboard</div>
            <div className="text-[7px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded font-mono">LIVE</div>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mb-2">
            {[
              { label: "PENDAPATAN", val: "Rp 12jt", color: "text-green-400" },
              { label: "PRODUK", val: "48", color: "text-cyan-400" },
              { label: "TRANSAKSI", val: "126", color: "text-orange-400" },
            ].map((s) => (
              <div key={s.label} className="bg-white/5 rounded p-1.5">
                <div className="text-[6px] text-gray-500 font-mono">{s.label}</div>
                <div className={`text-[9px] font-bold ${s.color}`}>{s.val}</div>
              </div>
            ))}
          </div>
          <div className="flex items-end gap-1 h-8 px-1">
            {[30, 60, 45, 80, 55, 90, 70].map((h, i) => (
              <div key={i} className="chart-bar" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FlutterVisual() {
  return (
    <div className="pv-base pv-flutter">
      <div className="phone-mock">
        <div className="phone-screen">
          <div className="flex justify-between items-center mb-2">
            <div>
              <div className="text-[7px] text-gray-400">Selamat datang,</div>
              <div className="text-[10px] font-bold text-white">Toko Berkah</div>
            </div>
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500"></div>
          </div>
          <div className="bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-md p-1.5 mb-2 border border-cyan-400/20">
            <div className="text-[6px] text-gray-300">Total Pendapatan</div>
            <div className="text-[11px] font-bold text-cyan-300">Rp 4.250.000</div>
            <div className="text-[6px] text-green-400">↑ 12% dari kemarin</div>
          </div>
          <div className="grid grid-cols-3 gap-1 mb-2">
            {["📦 Produk", "🧾 Jual", "📈 Laporan"].map((m) => (
              <div key={m} className="bg-white/5 rounded p-1 text-center text-[6px] text-gray-400">{m}</div>
            ))}
          </div>
          <div className="space-y-1">
            {[
              { name: "Kopi Arabika", stok: 24, price: "35k", color: "bg-orange-400/40" },
              { name: "Tas Rajut", stok: 8, price: "85k", color: "bg-cyan-400/40" },
            ].map((p) => (
              <div key={p.name} className="bg-white/5 rounded p-1 flex items-center gap-1">
                <div className={`w-3 h-3 rounded ${p.color}`}></div>
                <div className="flex-1">
                  <div className="text-[6px] text-white">{p.name}</div>
                  <div className="text-[5px] text-gray-500">Stok: {p.stok}</div>
                </div>
                <div className="text-[6px] text-green-400">Rp {p.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function IoTVisual() {
  return (
    <div className="pv-base pv-iot">
      <div className="iot-device">
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
          <div className="text-[8px] font-mono text-green-400">SMART BIN</div>
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="text-[9px] text-gray-400 font-mono mb-1">KAPASITAS</div>
          <div className="text-2xl font-bold text-green-400">76%</div>
          <div className="w-16 h-1 bg-white/10 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-400 to-cyan-400" style={{ width: "76%" }}></div>
          </div>
          <div className="text-[7px] text-yellow-400 mt-2 font-mono">⚡ OTOMATIS BUKA</div>
        </div>
        <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-1">
          {[
            { label: "SUHU", val: "28°", color: "text-cyan-300" },
            { label: "BATERAI", val: "87%", color: "text-green-300" },
            { label: "SIGNAL", val: "-67", color: "text-purple-300" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 rounded p-1 text-center">
              <div className="text-[6px] text-gray-500">{s.label}</div>
              <div className={`text-[8px] font-bold ${s.color}`}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-4 right-6 w-1 h-1 bg-green-400 rounded-full animate-ping"></div>
      <div className="absolute bottom-8 left-8 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: "0.5s" }}></div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 reveal">
          <div>
            <div className="section-tag mb-5">
              🛠 FEATURED WORK
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              Proyek <br />
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className={`project-card reveal ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {p.visual === "laravel" && <LaravelVisual />}
              {p.visual === "flutter" && <FlutterVisual />}
              {p.visual === "iot" && <IoTVisual />}

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono uppercase tracking-wider ${p.categoryColor}`}>
                    {p.category}
                  </span>
                  <span className="text-xs text-gray-500">{p.badge}</span>
                </div>

                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((tag) => (
                    <span key={tag} className="tech-badge">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span className="text-green-400">✓</span> {p.status}
                  </span>
                  <Link
                    href="/contact"
                    className="text-sm text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1.5 group"
                  >
                    Tanya detail
                    <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 reveal">
          <div className="glass rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10"></div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">Ada ide proyek yang menarik?</h3>
                <p className="text-gray-400">Saya terbuka untuk kolaborasi. Yuk ngobrol dan wujudkan bareng.</p>
              </div>
              <Link href="/contact" className="btn-primary whitespace-nowrap">
                ✉ Mulai Ngobrol
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}