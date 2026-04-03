/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export default function Certificates() {
  // Data Sertifikat
  const certificates = [
    {
        id: 1,
        title: "Front-End Web & Back-End with AI",
        issuer: "Asah led by Dicoding & Accenture",
        date: "14 Januari 2026",
        idNumber: "ASAH/GRAD/XXVI-01/F171D5Y0619",
        image: "/Image/[Asah 2025] Sertifikat - F171D5Y0619 - Fauzan Galang Raifan_page-0001.jpg" 
      }
  ];

  // Konfigurasi animasi
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="certificates" className="py-24 bg-[#060a14] relative min-h-screen overflow-hidden border-t border-white/5">
      
      {/* --- BACKGROUND ELEMENTS (Harmonis dengan Hero, Skills & Projects) --- */}
      {/* Grid lines vertikal */}
      {["25%", "50%", "75%"].map((l) => (
        <div key={l} className="absolute top-0 bottom-0 w-px pointer-events-none z-[1]"
          style={{ left: l, background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)" }} />
      ))}
      {/* Grid lines horizontal */}
      {["33%", "66%"].map((t) => (
        <div key={t} className="absolute left-0 right-0 h-px pointer-events-none z-[1]"
          style={{ top: t, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)" }} />
      ))}

      {/* Glow orbs - Disesuaikan posisinya agar unik namun tetap satu tema */}
      <div className="absolute w-[500px] h-[500px] rounded-full pointer-events-none z-0 top-20 -right-20"
        style={{ background: "rgba(160,92,255,0.07)", filter: "blur(100px)" }} />
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none z-0 bottom-10 -left-20"
        style={{ background: "rgba(56,130,255,0.07)", filter: "blur(100px)" }} />
      {/* ------------------------------------------------------------- */}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Dokumentasi pencapaian, pelatihan, dan sertifikasi kompetensi yang telah saya selesaikan dari berbagai institusi.
          </p>
        </motion.div>

        {/* Grid Certificates */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_rgba(160,92,255,0.15)] flex flex-col group"
            >
              {/* Bagian Gambar Sertifikat */}
              <div className="w-full aspect-[4/3] overflow-hidden relative border-b border-slate-800">
                <motion.img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#060a14]/30 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>

              {/* Bagian Konten Kartu */}
              <div className="p-6 flex flex-col flex-grow">
                <motion.h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors mb-3">
                  {cert.title}
                </motion.h3>

                <div className="mt-auto flex flex-col gap-1">
                   <p className="text-slate-400 text-sm font-medium">
                    {cert.issuer}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className="text-[10px] font-bold px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20 uppercase tracking-wider">
                      {cert.date}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}