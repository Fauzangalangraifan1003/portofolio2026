/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Wrapper Utama */}
      <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
        
        {/* Kontainer Navbar Full Width */}
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`pointer-events-auto w-full transition-all duration-300 border-b ${
            isScrolled 
              ? "bg-slate-950/70 backdrop-blur-xl border-white/10 shadow-lg py-4" 
              : "bg-transparent border-transparent py-6"
          }`}
        >
          {/* Inner Container */}
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
            
            {/* Logo diganti dengan Foto */}
            <a href="#home" className="flex items-center gap-2 group">
              <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all duration-300 shadow-sm">
                <img 
                  // GANTI PATH INI DENGAN NAMA FILE FOTOMU
                  src="/Image/Owner.jpeg" 
                  alt="Fauzan Profile" 
                  className="h-full w-full object-cover object-[center_20%] scale-110"
                />
              </div>
              {/* Kalau kamu mau tetap ada teks nama di sebelah foto, uncomment baris di bawah ini: */}
              {/* <span className="font-bold text-white text-lg hidden sm:block">Fauzan.</span> */}
            </a>

            {/* Menu Navigasi Desktop */}
            <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-slate-300 hover:text-white transition-colors duration-300 relative group py-1"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Tombol Hire Me (Desktop) */}
            <div className="hidden md:block">
              <a 
                href="#contact" 
                className="px-5 py-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/30 text-sm font-semibold rounded-full hover:bg-blue-600 hover:text-white hover:border-transparent transition-all duration-300"
              >
                Hire Me
              </a>
            </div>

            {/* Tombol Hamburger Menu (Mobile) */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-slate-300 hover:text-white transition-colors focus:outline-none p-2 rounded-full hover:bg-white/5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
            
          </div>
        </motion.nav>
      </header>

      {/* Dropdown Menu Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden"
          >
            <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-all"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/5 my-2" />
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-center px-6 py-3 bg-blue-600 text-white text-base font-semibold rounded-xl hover:bg-blue-500 transition-all shadow-lg"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}