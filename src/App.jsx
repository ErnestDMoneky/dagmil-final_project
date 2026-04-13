import AboutMe from "./components/AboutMe"
import Education from "./components/Education"
import Experience from "./components/Experience"
import Skills from "./components/Skills"
import Contact from "./components/Contact"

function App() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-white">

      <header className="text-center py-14 border-b border-white/10">
        <h1 className="text-4xl font-bold text-cyan-400">
          Ernest Angelo A. Dagmil
        </h1>
        <p className="text-gray-400 mt-2">
          Web Developer Portfolio
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-16">

        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />

      </main>

    </div>
  )
}

export default App;