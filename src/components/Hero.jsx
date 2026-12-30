// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function Hero() {
  const canvasRef = useRef(null);
  const [showCv, setShowCv] = useState(false);

  // Efek Partikel Background
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    
    resize();
    window.addEventListener("resize", resize);

    const COLORS = [
      "rgba(56,130,255,",
      "rgba(160,92,255,",
      "rgba(0,200,180,",
    ];
    
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ")";
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(56,130,255,${0.07 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060a14] pt-20 pb-10"
    >
      {/* --- BACKGROUND ELEMENTS --- */}
      {["25%", "50%", "75%"].map((l) => (
        <div key={l} className="absolute top-0 bottom-0 w-px pointer-events-none z-[1]"
          style={{ left: l, background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)" }} />
      ))}
      {["33%", "66%"].map((t) => (
        <div key={t} className="absolute left-0 right-0 h-px pointer-events-none z-[1]"
          style={{ top: t, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)" }} />
      ))}

      <div className="absolute w-[520px] h-[520px] rounded-full pointer-events-none -z-0 -top-16 -left-24"
        style={{ background: "rgba(56,130,255,0.18)", filter: "blur(90px)", animation: "drift 12s ease-in-out infinite alternate" }} />
      <div className="absolute w-[380px] h-[380px] rounded-full pointer-events-none z-0 -bottom-20 -right-16"
        style={{ background: "rgba(120,60,255,0.12)", filter: "blur(90px)", animation: "drift 9s ease-in-out infinite alternate-reverse" }} />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none" />

      {/* --- MAIN CONTENT (SPLIT LAYOUT) --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* KOLOM KIRI: TEKS */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Badge */}
          <motion.div variants={item} className="mb-8 inline-block">
            <span className="flex items-center gap-2 px-5 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.18em]"
              style={{ color: "#7db3ff", border: "1px solid rgba(56,130,255,0.25)", background: "rgba(56,130,255,0.07)", backdropFilter: "blur(10px)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#3882ff] shadow-[0_0_8px_#3882ff]"
                style={{ animation: "blink 2s ease-in-out infinite" }} />
              Welcome to my portfolio
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-white mb-4" style={{ letterSpacing: "-0.03em" }}>
            Hi, I'm <br className="hidden lg:block" />
            <span style={{ background: "linear-gradient(135deg, #3882ff 0%, #a05cff 50%, #00c8b4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Fauzan
            </span>
          </motion.h1>

          {/* Role */}
          <motion.p variants={item} className="text-xl sm:text-2xl font-bold mb-6" style={{ color: "rgba(255,255,255,0.2)", letterSpacing: "0.01em" }}>
            Web Developer &amp; Informatics Graduate
          </motion.p>

          {/* Description */}
          <motion.p variants={item} className="text-base md:text-lg leading-relaxed font-light max-w-xl mb-10 text-slate-400">
            Lulusan <span className="text-slate-200 font-medium">S1 Teknik Informatika STMIK Mardira Indonesia (IPK 3,65)</span> yang
            berfokus pada pengembangan aplikasi web berbasis Laravel, PHP, MySQL, serta teknologi frontend
            (HTML, CSS, dan JavaScript). Berpengalaman mengembangkan sistem secara menyeluruh mulai dari
            perancangan database, implementasi fitur, hingga pengujian aplikasi, serta terbiasa memanfaatkan
            AI tools untuk efisiensi proses coding, debugging, dan dokumentasi teknis.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} className="flex items-center gap-4 flex-wrap mb-12 justify-center lg:justify-start">
            <motion.a href="#projects" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-medium text-[15px] no-underline"
              style={{ background: "linear-gradient(135deg, #3882ff, #6040ee)", boxShadow: "0 4px 28px rgba(56,130,255,0.35)" }}>
              View Projects <span>→</span>
            </motion.a>
            <motion.a href="#contact" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full font-medium text-[15px] no-underline"
              style={{ color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(8px)" }}>
              Contact Me <span>↗</span>
            </motion.a>
            <motion.button type="button" onClick={() => setShowCv(true)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full font-medium text-[15px] cursor-pointer"
              style={{ color: "#7db3ff", border: "1px solid rgba(56,130,255,0.3)", background: "rgba(56,130,255,0.07)", backdropFilter: "blur(8px)" }}>
              Lihat CV <span>↗</span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div variants={item} className="flex items-center gap-8 justify-center lg:justify-start">
            {[
              { num: "5+", label: "Projects" },
              { num: "2+", label: "Years Coding" },
            // eslint-disable-next-line no-unused-vars
            ].map((s, i) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-3xl font-extrabold text-white mb-1" style={{ lineHeight: 1 }}>
                  {s.num.includes("+") ? <>{s.num.replace("+", "")}<span style={{ color: "#3882ff" }}>+</span></> : s.num}
                </span>
                <span className="text-[11px] uppercase tracking-widest text-slate-500">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* KOLOM KANAN: FOTO PROFIL */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="flex-1 flex justify-center lg:justify-end relative w-full max-w-md lg:max-w-none"
        >
          {/* Efek Pendaran di Belakang Foto */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] bg-gradient-to-tr from-blue-600 to-purple-500 rounded-full blur-[80px] opacity-40 animate-pulse"></div>

          {/* Container Foto dengan Efek Melayang (Floating) */}
          <motion.div 
            animate={{ y: [-15, 15, -15] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] xl:w-[450px] xl:h-[450px] rounded-full p-2"
            style={{ background: "linear-gradient(135deg, rgba(56,130,255,0.2), rgba(160,92,255,0.2))" }}
          >
            {/* Masking Lingkaran untuk Foto */}
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/10 bg-[#060a14] shadow-[0_0_50px_rgba(56,130,255,0.2)]">
              <img 
                // GANTI PATH INI DENGAN FOTO ASLIMU (Disarankan rasio 1:1 atau kotak)
                src="/Image/Owner.jpeg" 
                alt="Fauzan Profile" 
                className="w-full h-full object-cover object-[center_5%] scale-110 hover:scale-[1.15] transition-transform duration-700"
              />
            </div>

            {/* Elemen Dekoratif Orbit (Opsional, bikin makin cyber) */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-white/20"
            ></motion.div>
          </motion.div>
        </motion.div>

      </div>

      {/* Modal Preview CV */}
      {createPortal(
        <AnimatePresence>
          {showCv && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCv(false)}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[85vh] bg-slate-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
                <h3 className="text-white font-semibold text-sm sm:text-base">CV Fauzan Galang Raifan</h3>
                <div className="flex items-center gap-2">
                  <a
                    href="/CVFauzanGalangRaifan2026.pdf"
                    download="CVFauzanGalangRaifan2026.pdf"
                    className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white no-underline"
                    style={{ background: "linear-gradient(135deg, #3882ff, #6040ee)" }}
                  >
                    Unduh CV ↓
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowCv(false)}
                    aria-label="Tutup preview CV"
                    className="w-9 h-9 flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <iframe
                src="/CVFauzanGalangRaifan2026.pdf#toolbar=0&navpanes=0"
                title="Preview CV Fauzan Galang Raifan"
                className="flex-1 w-full bg-white"
              />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Tag style */}
      <style>{`
        @keyframes drift { from{transform:translate(0,0);} to{transform:translate(40px,30px);} }
        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:.3;} }
      `}</style>
    </section>
  );
}