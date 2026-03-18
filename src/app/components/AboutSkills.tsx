import { Progress } from "./ui/progress";

const skills = [
  { name: "React & TypeScript", level: 90 },
  { name: "HTML & CSS", level: 95 },
  { name: "JavaScript/ES6+", level: 88 },
  { name: "UI/UX Design", level: 82 },
];

export default function AboutSkills() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* About Column */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--bs-body-color)' }}>
              About Me
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I'm a passionate front-end developer and computer science student with a keen eye for design 
                and user experience. I love building responsive, accessible web applications that make a 
                difference in people's lives.
              </p>
              <p>
                Currently pursuing my degree in Computer Science, I've been developing web applications 
                for over 3 years. I'm constantly learning new technologies and best practices to improve 
                my craft. My goal is to create intuitive, performant, and beautiful digital experiences 
                that users love.
              </p>
              <p>
                When I'm not coding, you can find me exploring new design trends, contributing to open-source 
                projects, or sharing my knowledge through blog posts and tutorials.
              </p>
            </div>
          </div>

          {/* Skills Column */}
          <div id="skills" className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--bs-body-color)' }}>
              Skills
            </h2>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium" style={{ color: 'var(--bs-body-color)' }}>
                      {skill.name}
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--bs-primary)' }}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: 'var(--bs-primary)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Skills Tags */}
            <div className="pt-6">
              <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--bs-body-color)' }}>
                Technologies & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Git & GitHub",
                  "Figma",
                  "Tailwind CSS",
                  "Node.js",
                  "REST APIs",
                  "Responsive Design",
                  "Agile/Scrum",
                  "Jest & Testing",
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all duration-300 hover:scale-105"
                    style={{
                      borderColor: 'var(--bs-primary)',
                      color: 'var(--bs-primary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
