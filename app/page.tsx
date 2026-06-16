export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">

        <div className="lg:col-span-7 reveal">
          <div className="section-tag mb-6">
            <span className="status-dot !w-1.5 !h-1.5"></span>
            OPEN TO WORK · 2025
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
            Halo, saya<br />
            <span className="gradient-text">Fawaz Ridho Firdaus</span>
          </h1>

          <div className="text-2xl sm:text-3xl text-gray-300 font-light mb-6 flex items-center">
            <span className="font-mono text-cyan-400 mr-3">&gt;</span>
            <span id="typedText"></span>
            <span className="typing-cursor"></span>
          </div>

          <div className="flex flex-wrap gap-4 mb-12">
            <a href="#projects" className="btn-primary">
              Lihat Proyek Saya
            </a>
            <a href="#contact" className="btn-ghost">
              Mari Berkolaborasi
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-md">
            <div>
              <div className="text-3xl font-bold gradient-text">3</div>
              <div className="text-xs text-gray-500">Proyek</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">15</div>
              <div className="text-xs text-gray-500">Teknologi</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">100%</div>
              <div className="text-xs text-gray-500">Dedikasi</div>
            </div>
          </div>
        </div>

        {/* Code Window - kanan */}
        <div className="lg:col-span-5 reveal">
          <div className="relative">

            {/* Badge Laravel - kanan atas */}
            <div className="absolute -top-5 -right-4 z-10 flex items-center gap-3 bg-[#1a1a2e] border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-lg">
                🔥
              </div>
              <div className="leading-tight">
                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">backend</div>
                <div className="text-sm font-bold text-white">Laravel</div>
              </div>
            </div>

            {/* Badge IoT - kiri bawah */}
            <div className="absolute -bottom-5 -left-4 z-10 flex items-center gap-3 bg-[#1a1a2e] border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-lg">
                🔧
              </div>
              <div className="leading-tight">
                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">hardware</div>
                <div className="text-sm font-bold text-white">IoT & Arduino</div>
              </div>
            </div>

            {/* Code Window */}
            <div className="code-window font-mono text-sm overflow-hidden">

              {/* Title bar */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5 bg-white/[0.02]">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>

              {/* Code content */}
              <div className="p-6 space-y-1 text-[13px]">
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">1</span>
                  <span>
                    <span className="text-purple-400">const</span>
                    {" "}
                    <span className="text-cyan-300">developer</span>
                    {" "}
                    <span className="text-white">= {"{"}</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">2</span>
                  <span className="pl-4">
                    <span className="text-red-400">name</span>
                    <span className="text-white">: </span>
                    <span className="text-green-400">'Fawaz Ridho Firdaus'</span>
                    <span className="text-white">,</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">3</span>
                  <span className="pl-4">
                    <span className="text-red-400">role</span>
                    <span className="text-white">: </span>
                    <span className="text-green-400">'Full Stack Dev'</span>
                    <span className="text-white">,</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">4</span>
                  <span className="pl-4">
                    <span className="text-red-400">stack</span>
                    <span className="text-white">: [</span>
                    <span className="text-green-400">'Laravel'</span>
                    <span className="text-white">, </span>
                    <span className="text-green-400">'Flutter'</span>
                    <span className="text-white">, </span>
                    <span className="text-green-400">'IoT'</span>
                    <span className="text-white">],</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">5</span>
                  <span className="pl-4">
                    <span className="text-red-400">passion</span>
                    <span className="text-white">: </span>
                    <span className="text-green-400">'solve real problems'</span>
                    <span className="text-white">,</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">6</span>
                  <span className="pl-4">
                    <span className="text-red-400">available</span>
                    <span className="text-white">: </span>
                    <span className="text-purple-400">true</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 w-4 text-right select-none">7</span>
                  <span className="text-white">{"}"}</span>
                  <span className="text-white">;</span>
                </div>

                {/* Cursor line */}
                <div className="flex gap-4 mt-3 items-center">
                  <span className="text-gray-600 w-4 text-right select-none">8</span>
                  <span className="text-gray-500 text-xs italic">// let's build something great</span>
                  <span className="inline-block w-[2px] h-4 bg-cyan-400 animate-pulse ml-1"></span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}