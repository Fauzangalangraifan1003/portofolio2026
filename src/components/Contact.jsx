/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { FaWhatsapp, FaEnvelope, FaLinkedin } from "react-icons/fa"; // Pastikan sudah install react-icons

export default function Contact() {
  const contactLinks = [
    {
      name: "WhatsApp",
      icon: <FaWhatsapp size={28} />,
      link: "https://wa.me/6285624629834", // Ganti dengan nomormu
      color: "text-green-400 border-green-400/20 bg-green-400/10 hover:bg-green-500 hover:text-white hover:border-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
    },
    {
      name: "Email",
      icon: <FaEnvelope size={28} />,
      link: "fauzanfrojeck@gmail.com", // Ganti dengan emailmu
      color: "text-blue-400 border-blue-400/20 bg-blue-400/10 hover:bg-blue-500 hover:text-white hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin size={28} />,
      link: "https://www.linkedin.com/in/fauzan10/", // Ganti dengan link LinkedIn-mu
      color: "text-cyan-400 border-cyan-400/20 bg-cyan-400/10 hover:bg-cyan-500 hover:text-white hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
    }
  ];

  // Variasi animasi untuk memunculkan elemen satu per satu saat di-scroll
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 } // Jeda waktu antar tombol muncul
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="py-24 bg-[#060a14] relative overflow-hidden border-t border-white/5">
      
      {/* --- BACKGROUND ELEMENTS (Harmonis dengan section lainnya) --- */}
      {["25%", "50%", "75%"].map((l) => (
        <div key={l} className="absolute top-0 bottom-0 w-px pointer-events-none z-[1]"
          style={{ left: l, background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)" }} />
      ))}
      {["33%", "66%"].map((t) => (
        <div key={t} className="absolute left-0 right-0 h-px pointer-events-none z-[1]"
          style={{ top: t, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)" }} />
      ))}

      {/* Glow orbs untuk Contact */}
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none z-0 top-0 left-1/2 -translate-x-1/2"
        style={{ background: "rgba(56,130,255,0.08)", filter: "blur(100px)" }} />
      {/* ------------------------------------------------------------- */}

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* Header dianimasikan saat masuk layar (whileInView) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }} // Animasi jalan saat 50% elemen masuk layar
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Connect</span>
          </h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg">
            Saya terbuka untuk diskusi proyek web development, kolaborasi, atau sekadar bertukar sapa. Jangan ragu untuk menghubungi saya!
          </p>
        </motion.div>

        {/* Tombol Contact dianimasikan bergantian (stagger) saat di-scroll */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {contactLinks.map((contact, i) => (
            <motion.a
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }} // Efek loncat saat di-hover
              whileTap={{ scale: 0.95 }}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center justify-center gap-4 p-8 rounded-2xl border transition-all duration-300 font-semibold backdrop-blur-sm ${contact.color}`}
            >
              {contact.icon}
              <span className="text-lg">{contact.name}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Footer minimalis di bagian paling bawah */}
      <div className="absolute bottom-6 left-0 w-full text-center z-10">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Fauzan. All rights reserved.
        </p>
      </div>
    </section>
  );
}