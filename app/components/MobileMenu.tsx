export default function MobileMenu() {
  return (
    <div id="mobileMenu" className="mobile-menu fixed inset-0 z-[60] md:hidden">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" id="menuOverlay"></div>

      <div className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-[#0a0a1a] border-l border-white/10 p-6 flex flex-col">
        
        <div className="flex justify-between items-center mb-10">
          <span className="font-bold text-lg">Menu</span>
          <button id="closeMenu" className="w-10 h-10 flex items-center justify-center rounded-lg glass">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          <a href="#home" className="mobile-link text-2xl font-semibold py-3 border-b border-white/5 flex items-center justify-between">
            <span>Home</span>
            <i className="fa-solid fa-arrow-right text-sm text-gray-500"></i>
          </a>

          <a href="#about" className="mobile-link text-2xl font-semibold py-3 border-b border-white/5 flex items-center justify-between">
            <span>About</span>
            <i className="fa-solid fa-arrow-right text-sm text-gray-500"></i>
          </a>

          <a href="#projects" className="mobile-link text-2xl font-semibold py-3 border-b border-white/5 flex items-center justify-between">
            <span>Projects</span>
            <i className="fa-solid fa-arrow-right text-sm text-gray-500"></i>
          </a>

          <a href="#contact" className="mobile-link text-2xl font-semibold py-3 border-b border-white/5 flex items-center justify-between">
            <span>Contact</span>
            <i className="fa-solid fa-arrow-right text-sm text-gray-500"></i>
          </a>
        </nav>

        <div className="mt-auto pt-6">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span className="status-dot"></span>
            <span className="font-mono">Tersedia untuk proyek</span>
          </div>

          <div className="flex gap-3">
            <a href="#" className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-cyan-400">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-cyan-400">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-cyan-400">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}