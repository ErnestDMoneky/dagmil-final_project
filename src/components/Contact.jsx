import { useState } from "react"

const Contact = () => {
  const [name, setName] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Message sent by ${name}`)
  }

  return (
    <section className="animate-fade-left">
      <div className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10">

        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
          Contact
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full p-3 rounded bg-white/5 border border-white/10 text-white focus:border-cyan-400 outline-none transition"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded transition hover:scale-105">
            Send
          </button>

        </form>

      </div>
    </section>
  )
}

export default Contact;