const Skills = () => {
  const skills = ["React", "Tailwind", "JavaScript", "HTML", "CSS", "Git"]

  return (
    <section className="animate-fade-up">

      <div className="bg-white/5 border border-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl">

        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
          Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="text-center px-3 py-2 rounded-lg bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>

    </section>
  )
}

export default Skills;