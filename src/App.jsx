import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Certificates from "./components/Certificates"
import Contact from "./components/Contact"

function App() {
  return (
    // min-h-screen memastikan tinggi minimal web adalah 100% dari layar perangkat
    // overflow-x-hidden mencegah website bisa digeser ke kiri/kanan secara tidak sengaja
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
    </div>
  )
}

export default App