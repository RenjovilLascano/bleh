import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-8">
          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            Your Full Name
          </h1>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-300">
            Front-End Developer and Student
          </h2>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-lg text-gray-400 leading-relaxed">
            Passionate about creating beautiful, intuitive web experiences. 
            I specialize in modern web technologies and love turning complex problems 
            into simple, elegant solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button
              onClick={scrollToProjects}
              className="group px-8 py-4 rounded-xl text-white font-medium transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl flex items-center gap-2"
              style={{ backgroundColor: 'var(--bs-primary)' }}
            >
              View My Work
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="px-8 py-4 rounded-xl text-white font-medium border-2 border-white/30 hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105 flex items-center gap-2"
            >
              <Download className="h-5 w-5" />
              Download CV
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full mx-auto flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'var(--bs-primary)' }}></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'var(--bs-secondary)' }}></div>
    </section>
  );
}
