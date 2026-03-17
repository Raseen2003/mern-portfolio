import React from 'react';
import { projects } from './data/projects';

export default function App() {
  const skillCategories = [
    {
      title: "MERN Stack",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
      icon: "🌐"
    },
    {
      title: "Frontend & Styling",
      skills: ["JavaScript (ES6+)", "Tailwind CSS", "Redux Toolkit", "Next.js", "HTML5/CSS3"],
      icon: "🎨"
    },
    {
      title: "Tools & Backend",
      skills: ["REST APIs", "Git/GitHub", "Postman", "JWT Auth", "Vercel"],
      icon: "🛠️"
    }
  ];
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* --- STICKY NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Raseen
              </span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-8 text-sm font-medium">
                <a href="#home" className="text-slate-300 hover:text-cyan-400 transition-colors">Home</a>
                <a href="#about-me" className="text-slate-300 hover:text-cyan-400 transition-colors">About Me</a>
                <a href="#projects" className="text-slate-300 hover:text-cyan-400 transition-colors">Projects</a>
                <a href="#skills" className="text-slate-300 hover:text-cyan-400 transition-colors">Skills</a>
                <a href="#contact" className="px-5 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white transition-all shadow-lg shadow-cyan-900/20">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative flex flex-col items-center justify-center h-[calc(100vh-64px)] px-4 text-center">
        {/* Decorative Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Hi, I'm <span className="text-cyan-400">Mohammed Raseen </span>
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          A passionate <span className="text-slate-200">Front-End Developer</span> specializing in building
          responsive, high-performance web applications with React and Tailwind CSS.
        </p>

        <div className="flex gap-4">
          <a href="#projects" className="px-8 py-3 rounded-lg bg-slate-100 text-slate-900 font-semibold hover:bg-white transition-all">
            View Work
          </a>
          <a
            href="/Mohammed Raseen.pdf"   // Path to the file in your public folder
            download="Mohammed Raseen.pdf" // This attribute forces the download
            className="px-8 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 transition-all cursor-pointer"
          >
            Resume
          </a>
        </div>
      </section>

      {/* --- PLACEHOLDER SECTIONS (To test scrolling) --- */}
      <section id="about-me" className="h-screen  bg-slate-800/30 flex items-center justify-center py-20 px-4 ">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block">
            About Me
          </h2>

          <div className="text-slate-300 text-lg leading-relaxed mb-12">
            <p className="mb-6">
              I am a <span className="text-white font-medium">MERN Stack Developer</span> based in Ponnani, Kerala.
              I bridge the gap between complex backend logic and elegant frontend design to create
              complete, production-ready applications.
            </p>
            <p>
              Whether it's architecting a <span className="text-cyan-400">RESTful API</span> or crafting
              a responsive UI with <span className="text-cyan-400">Tailwind</span>, I focus on performance,
              security, and user experience.
            </p>
          </div>

          {/* Quick Tech Stack Icons/Labels */}
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'Redux'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full border border-slate-700 bg-slate-800/50 text-slate-300 
                 cursor-default transition-all duration-300 ease-in-out
                 hover:border-cyan-500 hover:text-white hover:bg-slate-800 
                 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:-translate-y-1"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="h-screen py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block">
              Featured Projects
            </h2>
            <p className="text-slate-400">A selection of my recent full-stack and frontend work.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-slate-800/40 border border-slate-700 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]"
              >
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-wider font-bold text-cyan-500/80 bg-cyan-500/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a href={project.github} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">GitHub</a>
                  <a href={project.link} className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors">Live Demo →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className=" bg-slate-800/30 py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent inline-block">
              Technical Expertise
            </h2>
            <p className="text-slate-400 mt-4">Built on a BCA foundation and professional internship experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((cat, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-800/20 border border-slate-800 hover:border-cyan-500/50 transition-all group">
                <div className="text-3xl mb-4">{cat.icon}</div>
                <h3 className="text-xl font-bold text-white mb-6 group-hover:text-cyan-400 transition-colors">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm bg-slate-900 border border-slate-700 rounded-md text-slate-300 hover:text-white hover:border-cyan-500 transition-all cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="h-screen py-24 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

            {/* Left Side: Contact Info */}
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Let's <span className="text-cyan-400">Connect</span></h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                I'm currently looking for new opportunities as a MERN Stack Developer.
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">📍</div>
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="text-slate-200">Ponnani, Kerala, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">📧</div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="text-slate-200">your.email@example.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <form action="https://formspree.io/f/your-id" method="POST" className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input type="text" name="name" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Mohammed Raseen" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input type="email" name="email" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="raseen@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea name="message" rows="4" required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Hi Raseen, I have a project for you..."></textarea>
              </div>
              <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-cyan-900/20">
                Send Message
              </button>
            </form>

          </div>
        </div>
      </section>
    </div>
  );
}