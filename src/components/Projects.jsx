/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export default function Projects() {
  // Data proyek
  const projects = [
    {
      id: 1,
      title: "Website Pondok Pesantren",
      desc: "Sistem informasi web dengan CMS kustom untuk efisiensi pengelolaan konten, dibangun dengan antarmuka yang responsif.",
      tech: ["PHP Native", "MySQL"],
      image: "/Image/Web Pondok Pesantren.jpg" 
    },
    {
      id: 2,
      title: "E-Kasir",
      desc: "Aplikasi manajemen dengan fitur kelola produk dan transaksi penjualan. Dibangun menggunakan arsitektur MVC.",
      tech: ["Laravel","Mysql"],
      image: "/Image/e-kasir.png"
    },
    {
      id: 3,
      title: "Simgaji-in LPK CTI Ciamis",
      desc: "Aplikasi Web yang responsif dengan fitur utama, penggajian dan presensi instruktur.",
      tech: ["Laravel","Mysql"],
      image: "/Image/Mobile.png"
    },
    {
      id: 4,
      title: "Perpustakaan Sekolah",
      desc: "Sistem informasi manajemen perpustakaan untuk mempermudah sirkulasi peminjaman dan pengembalian buku.",
      tech: ["Laravel","Mysql"],
      image: null // Tambahkan screenshot proyek di public/Image lalu isi path-nya di sini
    },
    {
      id: 5,
      title: "Sistem Pendukung Keputusan Rekomendasi Judul Skripsi",
      desc: "Aplikasi web berbasis JavaScript yang membantu mahasiswa menentukan rekomendasi judul skripsi secara objektif melalui metode pengambilan keputusan multi-kriteria. Data kriteria, alternatif, dan hasil perhitungan dikelola menggunakan database Turso.",
      tech: ["JavaScript", "Turso DB"],
      image: null // Screenshot menyusul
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
    <section id="projects" className="py-24 bg-[#060a14] relative min-h-screen overflow-hidden border-t border-white/5">
      
      {/* --- BACKGROUND ELEMENTS (Harmonis dengan Hero & Skills) --- */}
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

      {/* Glow orbs - Disesuaikan posisinya untuk membingkai grid proyek */}
      <div className="absolute w-[600px] h-[600px] rounded-full pointer-events-none z-0 -top-40 -left-40"
        style={{ background: "rgba(56,130,255,0.08)", filter: "blur(100px)" }} />
      <div className="absolute w-[500px] h-[500px] rounded-full pointer-events-none z-0 bottom-10 -right-40"
        style={{ background: "rgba(120,60,255,0.06)", filter: "blur(100px)" }} />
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
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Beberapa proyek akademik dan pelatihan yang telah saya kembangkan dari proses analisis hingga implementasi kode.
          </p>
        </motion.div>

        {/* Grid Projects */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((p) => (
            <motion.div
              key={p.id}
              variants={cardVariants}
              className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_rgba(37,99,235,0.15)] flex flex-col group"
            >
              {/* Bagian Gambar Proyek */}
              <div className="w-full h-48 overflow-hidden relative border-b border-slate-800">
                {p.image ? (
                  <motion.img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600/20 via-slate-900 to-purple-600/20 px-6 text-center group-hover:scale-110 transition-transform duration-500">
                    <span className="text-lg font-bold text-white/70 tracking-wide">{p.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-[#060a14]/30 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>
              </div>

              {/* Bagian Konten Kartu */}
              <div className="p-6 flex flex-col flex-grow">
                <motion.h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-3">
                  {p.title}
                </motion.h3>

                <p className="text-slate-400 leading-relaxed mb-6 flex-grow text-sm">
                  {p.desc}
                </p>

                {/* Tags Teknologi */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.tech.map((tech, index) => (
                    <span 
                      key={index} 
                      className="text-xs font-medium px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}