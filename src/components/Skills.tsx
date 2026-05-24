export default function Skills() {
  const frontend = ["Figma", "HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"];
  const backend = ["Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "Firebase", "REST API"];
  const tools = ["Git", "GitHub", "Postman", "Netlify", "Vercel", "VS Code"];

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-3xl font-bold">&lt;</span>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Skills</h2>
          <span className="text-primary text-3xl font-bold">/&gt;</span>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Frontend */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">Frontend</h3>
            <div className="flex flex-wrap gap-3">
              {frontend.map((skill) => (
                <span
                  key={skill}
                  className="px-6 py-3 bg-white border border-slate-200 rounded-3xl text-slate-700 hover:border-primary hover:text-primary hover:shadow-md transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">Backend</h3>
            <div className="flex flex-wrap gap-3">
              {backend.map((skill) => (
                <span
                  key={skill}
                  className="px-6 py-3 bg-white border border-slate-200 rounded-3xl text-slate-700 hover:border-accent hover:text-accent hover:shadow-md transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">Tools &amp; Others</h3>
            <div className="flex flex-wrap gap-3">
              {tools.map((skill) => (
                <span
                  key={skill}
                  className="px-6 py-3 bg-white border border-slate-200 rounded-3xl text-slate-700 hover:border-primary hover:text-primary hover:shadow-md transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}