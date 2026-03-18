import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with shopping cart, payment integration, and user authentication. Built with modern web technologies for optimal performance.",
    image: "https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMHNjcmVlbnxlbnwxfHx8fDE3NzM3NjkzNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Mobile App UI",
    description: "Sleek and intuitive mobile application interface with smooth animations and responsive design. Focused on user experience and accessibility.",
    image: "https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzczNjkwNTMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React Native", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Real-time data visualization dashboard with interactive charts and graphs. Features comprehensive data analysis tools and customizable reports.",
    image: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzM3Nzk4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Vue.js", "D3.js", "Firebase"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[color:var(--bs-body-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--bs-body-color)' }}>
            Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-[color:var(--bs-card-bg)] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold" style={{ color: 'var(--bs-body-color)' }}>
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs font-medium rounded-full text-white"
                      style={{ backgroundColor: 'var(--bs-secondary)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    className="flex-1 px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
                    style={{ backgroundColor: 'var(--bs-primary)' }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </button>
                  <button
                    className="px-4 py-2 rounded-lg border-2 font-medium hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2"
                    style={{ borderColor: 'var(--bs-primary)', color: 'var(--bs-primary)' }}
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
