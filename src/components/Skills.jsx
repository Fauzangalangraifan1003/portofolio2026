// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { 
  FaHtml5, FaCss3Alt, FaJs, FaPhp, FaLaravel, FaDatabase, FaPlug, FaMobileAlt,
  FaFileWord, FaFileExcel, FaFilePowerpoint, FaPalette, FaCode, FaGitAlt, FaVideo, FaGoogle,
  FaComments, FaMicrochip, FaSearchPlus, FaUsers, FaLightbulb,
  FaPuzzlePiece, FaClock, FaBullhorn
} from "react-icons/fa";

export default function Skills() {
  // Data Technical Skills dari CV
  const technicalSkills = [
    { name: "HTML5", level: 65, status: "Basic", icon: <FaHtml5 size={40} className="text-orange-500" /> },
    { name: "CSS3", level: 60, status: "Basic", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
    { name: "JavaScript", level: 45, status: "Beginner", icon: <FaJs size={40} className="text-yellow-400" /> },
    { name: "PHP", level: 55, status: "Basic", icon: <FaPhp size={40} className="text-indigo-400" /> },
    { name: "Laravel", level: 70, status: "Beginner", icon: <FaLaravel size={40} className="text-red-500" /> },
    { name: "MySQL", level: 55, status: "Basic", icon: <FaDatabase size={40} className="text-blue-300" /> },
    { name: "REST API", level: 55, status: "Basic", icon: <FaPlug size={40} className="text-emerald-400" /> },
    { name: "Responsive Design", level: 60, status: "Basic", icon: <FaMobileAlt size={40} className="text-cyan-400" /> },
  ];

  // Data Tools & Office dari CV
  const officeSkills = [
    { name: "MS Word", level: 70, status: "Intermediate", icon: <FaFileWord size={40} className="text-blue-600" /> },
    { name: "MS Excel", level: 60, status: "Basic", icon: <FaFileExcel size={40} className="text-green-600" /> },
    { name: "MS PowerPoint", level: 70, status: "Intermediate", icon: <FaFilePowerpoint size={40} className="text-orange-600" /> },
    { name: "Canva", level: 65, status: "Basic", icon: <FaPalette size={40} className="text-blue-400" /> },
    { name: "VS Code", level: 75, status: "Intermediate", icon: <FaCode size={40} className="text-sky-400" /> },
    { name: "Git", level: 55, status: "Basic", icon: <FaGitAlt size={40} className="text-orange-500" /> },
    { name: "CapCut", level: 70, status: "Intermediate", icon: <FaVideo size={40} className="text-pink-400" /> },
    { name: "Google Workspace", level: 65, status: "Basic", icon: <FaGoogle size={40} className="text-emerald-400" /> },
  ];

  // Data Soft Skills dari CV
  const softSkills = [
    { name: "Komunikasi Efektif", icon: <FaComments size={30} className="text-emerald-400" /> },
    { name: "Analitis & Sistematis", icon: <FaMicrochip size={30} className="text-purple-400" /> },
    { name: "Teliti & Detail Oriented", icon: <FaSearchPlus size={30} className="text-amber-400" /> },
    { name: "Bekerja dalam Tim", icon: <FaUsers size={30} className="text-pink-400" /> },
    { name: "Adaptif Teknologi", icon: <FaLightbulb size={30} className="text-cyan-400" /> },
    { name: "Problem Solving", icon: <FaPuzzlePiece size={30} className="text-blue-400" /> },
    { name: "Manajemen Waktu", icon: <FaClock size={30} className="text-red-400" /> },
    { name: "Kemampuan Presentasi", icon: <FaBullhorn size={30} className="text-yellow-400" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } }
  };

  return (
    // Perbaikan: Mengganti bg-slate-950 menjadi bg-[#060a14] dan menambah overflow-hidden
    <section id="skills" className="py-24 bg-[#060a14] relative overflow-hidden border-t border-white/5">
      
      {/* --- BACKGROUND ELEMENTS (Diambil dari Hero) --- */}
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

      {/* Glow orbs - disesuaikan posisinya agar pas untuk halaman Skills */}
      <div className="absolute w-[520px] h-[520px] rounded-full pointer-events-none z-0 -top-40 -right-24"
        style={{ background: "rgba(56,130,255,0.12)", filter: "blur(90px)" }} />
      <div className="absolute w-[380px] h-[380px] rounded-full pointer-events-none z-0 top-1/2 -left-16"
        style={{ background: "rgba(120,60,255,0.08)", filter: "blur(90px)" }} />
      <div className="absolute w-[200px] h-[200px] rounded-full pointer-events-none z-0 bottom-0 left-1/2 -translate-x-1/2"
        style={{ background: "rgba(0,200,180,0.06)", filter: "blur(90px)" }} />
      {/* ----------------------------------------------- */}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Expertise</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Kumpulan kemampuan teknis dan soft skills yang terus saya kembangkan melalui berbagai proyek akademik dan pelatihan.
          </p>
        </div>

        {/* --- KATEGORI 1 --- */}
        <div className="mb-20">
          <h3 className="text-xl font-semibold text-white mb-8 border-l-4 border-blue-500 pl-4 uppercase tracking-wider italic">Technical Development (Fundamental)</h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {technicalSkills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} variants={cardVariants} />
            ))}
          </motion.div>
        </div>

        {/* --- KATEGORI 2 --- */}
        <div className="mb-20">
          <h3 className="text-xl font-semibold text-white mb-8 border-l-4 border-purple-500 pl-4 uppercase tracking-wider italic">Office & Design Tools</h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {officeSkills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} variants={cardVariants} />
            ))}
          </motion.div>
        </div>

        {/* --- KATEGORI 3 --- */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-8 border-l-4 border-emerald-500 pl-4 uppercase tracking-wider italic">Core Soft Skills</h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {softSkills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  borderColor: "rgba(16, 185, 129, 0.4)",
                  transition: { type: "spring", stiffness: 400, damping: 25 }
                }}
                className="flex items-center gap-4 bg-slate-900/40 border border-slate-800 p-4 rounded-xl transition-colors shadow-md cursor-default"
              >
                <div className="shrink-0">{skill.icon}</div>
                <p className="text-slate-200 font-medium text-sm leading-tight">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, variants }) {
  return (
    <motion.div
      variants={variants}
      whileHover={{ 
        scale: 1.05, 
        y: -12,
        borderColor: "rgba(59, 130, 246, 0.5)",
        transition: { 
          type: "spring", 
          stiffness: 260, 
          damping: 20, 
          mass: 1 
        }
      }}
      className="group bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col items-center gap-3 hover:bg-slate-800/60 transition-colors shadow-xl cursor-default relative overflow-hidden"
    >
      {/* Efek Glow di belakang ikon saat hover */}
      <div className="absolute -top-10 -left-10 w-24 h-24 bg-blue-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <motion.div 
        className="mb-2 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
      >
        {skill.icon}
      </motion.div>

      <p className="font-medium text-slate-300 group-hover:text-white text-sm text-center">
        {skill.name}
      </p>
      
      <div className="flex flex-col items-center mt-auto">
        <span className="text-xs text-blue-400 font-bold tracking-wider">{skill.level}%</span>
        <span className="text-[9px] text-slate-500 uppercase font-semibold tracking-tighter">{skill.status}</span>
      </div>

      {/* Progress Bar yang Smooth */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut", delay: 0.3 }}
          className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        />
      </div>
    </motion.div>
  );
}