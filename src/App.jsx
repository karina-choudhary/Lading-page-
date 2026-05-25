import { useState } from "react";
import React from "react";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen bg-black relative overflow-y-auto text-white scroll-smooth">
      
      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-70 pointer-events-none z-0"></div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6 z-20">
        <h2 className="text-white text-2xl font-bold tracking-wide"> NOVA </h2>
        <div className="flex gap-8 text-gray-300 text-sm">
          <a href="#" className="hover:text-purple-400 transition"> Home </a>
          <a href="#" className="hover:text-purple-400 transition"> Features </a>
          <a href="#" className="hover:text-purple-400 transition"> Contact </a>
        </div>
      </nav>

      {/* Main Floor Glow */}
      <div className="absolute bottom-[-220px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600 rounded-full blur-[220px] opacity-40 pointer-events-none"></div>
      
      {/* Blue Side Glow */}
      <div className="absolute bottom-[-100px] left-[20%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[180px] opacity-20 pointer-events-none"></div>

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

      {/* CONTENT WRAPPER */}
      <div className="relative z-10 w-full flex flex-col min-h-screen">
        
        {/* HERO SECTION */}
        <section className="min-h-screen flex items-center justify-center pt-20 flex-shrink-0">
          <div className="text-center px-6 max-w-5xl">
            <p className="text-purple-400 uppercase tracking-[0.4em] text-sm mb-6"> Future Interface </p>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold leading-tight bg-gradient-to-r from-white via-purple-200 to-blue-400 text-transparent bg-clip-text"> 
              A Brand New <br /> Experience 
            </h1>
            <p className="text-gray-400 text-lg mt-8 max-w-2xl mx-auto leading-relaxed"> 
              Building immersive futuristic interfaces with React and Tailwind CSS for modern digital experiences. 
            </p>
            
            {/* Button */}
            <button onClick={() => setOpen(true)} className="mt-10 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:scale-105 hover:shadow-purple-500/50 transition-all duration-300 shadow-lg shadow-purple-500/20"> 
              Get Started 
            </button>
            
            {/* Floating Dots */}
            <div className="mt-6 flex justify-center gap-4">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-ping"></div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce"></div>
            </div>
            
            {/* Floating Card */}
            <div className="mt-12 mx-auto w-72 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl animate-pulse">
              <h3 className="text-xl font-semibold text-white"> AI Powered Design </h3>
              <p className="text-gray-400 mt-3 text-sm leading-relaxed"> 
                Creating futuristic interfaces with immersive visual experiences and modern frontend technologies. 
              </p>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-24 px-6 md:px-12 flex-shrink-0">
          <div className="text-center mb-16">
            <p className="text-purple-400 uppercase tracking-[0.3em] text-sm"> Features </p>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text"> Why NOVA? </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1 */}
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-2xl"> 🚀 </div>
              <h3 className="text-2xl font-semibold mt-6"> Fast Experience </h3>
              <p className="text-gray-400 mt-4 leading-relaxed"> Optimized futuristic interface built with React and Tailwind CSS for smooth modern experiences. </p>
            </div>
            
            {/* Card 2 */}
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-2xl"> ✨ </div>
              <h3 className="text-2xl font-semibold mt-6"> Cinematic UI </h3>
              <p className="text-gray-400 mt-4 leading-relaxed"> Beautiful glow effects, immersive particles, and dynamic rays create a cinematic futuristic interface experience. </p>
            </div>
            
            {/* Card 3 */}
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-pink-500 flex items-center justify-center text-2xl"> ⚡ </div>
              <h3 className="text-2xl font-semibold mt-6"> Fluid Control </h3>
              <p className="text-gray-400 mt-4 leading-relaxed"> High responsiveness paired with modern frontend architecture built for scalable deployments. </p>
            </div>
          </div>
        </section>

        {/* SIMPLE & CLEAN FUTURISTIC FOOTER */}
        <footer className="mt-auto w-full border-t border-white/10 py-10 px-10 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-20">
          <div className="text-center sm:text-left">
            <h3 className="text-white font-bold text-xl tracking-wider">NOVA</h3>
            <p className="text-gray-500 text-xs mt-1">© {new Date().getFullYear()} Nova Labs. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-purple-400 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-purple-400 transition-colors duration-300">Terms</a>
            <a href="#" className="hover:text-purple-400 transition-colors duration-300">Contact</a>
          </div>
        </footer>

      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 w-full max-w-md text-center shadow-2xl">
            <h2 className="text-3xl font-bold text-white"> Welcome to NOVA 🚀 </h2>
            <p className="text-gray-400 mt-4"> This futuristic interface is built using React and Tailwind CSS. </p>
            <button onClick={() => setOpen(false)} className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:scale-105 transition-all duration-300">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

