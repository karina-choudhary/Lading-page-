
import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden text-white">

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6 z-20">

        <h2 className="text-white text-2xl font-bold tracking-wide">
          NOVA
        </h2>

        <div className="flex gap-8 text-gray-300 text-sm">

          <a href="#" className="hover:text-white transition">
            Home
          </a>

          <a href="#" className="hover:text-white transition">
            Features
          </a>

          <a href="#" className="hover:text-white transition">
            Contact
          </a>

        </div>

      </nav>

      {/* Main Glow */}
      <div className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600 rounded-full blur-[180px] opacity-30"></div>

      {/* Secondary Glow */}
      <div className="absolute bottom-0 left-[30%] w-[400px] h-[400px] bg-blue-500 rounded-full blur-[150px] opacity-20"></div>

      {/* Particles */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full opacity-60 animate-ping"></div>

      <div className="absolute top-40 right-32 w-3 h-3 bg-purple-400 rounded-full opacity-70 animate-pulse"></div>

      <div className="absolute bottom-40 left-32 w-2 h-2 bg-blue-400 rounded-full opacity-50 animate-bounce"></div>

      <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-white rounded-full opacity-40"></div>

      <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-blue-300 rounded-full opacity-30"></div>

      {/* Rays */}
      <div className="absolute bottom-0 left-1/2 w-[1px] h-72 bg-gradient-to-t from-purple-500 to-transparent rotate-[20deg] opacity-50"></div>

      <div className="absolute bottom-0 left-1/2 w-[1px] h-80 bg-gradient-to-t from-blue-500 to-transparent rotate-[-20deg] opacity-40"></div>

      <div className="absolute bottom-0 left-1/2 w-[1px] h-96 bg-gradient-to-t from-purple-400 to-transparent rotate-[45deg] opacity-30"></div>

      <div className="absolute bottom-0 left-1/2 w-[1px] h-64 bg-gradient-to-t from-blue-400 to-transparent rotate-[-45deg] opacity-30"></div>

      <div className="absolute bottom-0 left-1/2 w-[1px] h-[500px] bg-gradient-to-t from-pink-500 to-transparent rotate-[70deg] opacity-20"></div>

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center relative z-10">

        <div className="text-center px-6 max-w-4xl">

          <p className="text-purple-400 uppercase tracking-[0.4em] text-sm mb-6">
            Future Interface
          </p>

          <h1 className="text-7xl md:text-8xl font-extrabold leading-tight bg-gradient-to-r from-white via-purple-200 to-blue-400 text-transparent bg-clip-text">
            A Brand New
            <br />
            Experience
          </h1>

          <p className="text-gray-400 text-lg mt-8 max-w-2xl mx-auto leading-relaxed">
            Building immersive futuristic interfaces with React and Tailwind CSS
            for modern digital experiences.
          </p>

          <button className="mt-10 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20">
            Get Started
          </button>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-4">

            <div className="w-3 h-3 bg-purple-400 rounded-full animate-ping"></div>

            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>

            <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce"></div>

          </div>

          {/* Glass Card */}
          <div className="mt-12 mx-auto w-72 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">

            <h3 className="text-xl font-semibold text-white">
              AI Powered Design
            </h3>

            <p className="text-gray-400 mt-3 text-sm leading-relaxed">
              Creating futuristic interfaces with immersive visual experiences and modern frontend technologies.
            </p>

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}
      <section className="relative z-10 px-6 pb-24">

        <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-white to-purple-400 text-transparent bg-clip-text">
          What Users Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">

          {/* Card 1 */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300">

            <p className="text-gray-300 leading-relaxed">
              “This futuristic interface completely changed our product experience.”
            </p>

            <div className="mt-6">

              <h3 className="text-white font-semibold">
                Alex Morgan
              </h3>

              <p className="text-gray-500 text-sm">
                Product Designer
              </p>

            </div>

          </div>

          {/* Card 2 */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300">

            <p className="text-gray-300 leading-relaxed">
              “Beautiful animations and smooth responsive layouts. Amazing work.”
            </p>

            <div className="mt-6">

              <h3 className="text-white font-semibold">
                Sarah Lee
              </h3>

              <p className="text-gray-500 text-sm">
                Frontend Developer
              </p>

            </div>

          </div>

          {/* Card 3 */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300">

            <p className="text-gray-300 leading-relaxed">
              “One of the cleanest futuristic UI concepts I’ve seen recently.”
            </p>

            <div className="mt-6">

              <h3 className="text-white font-semibold">
                Daniel Kim
              </h3>

              <p className="text-gray-500 text-sm">
                UI Engineer
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default App;

