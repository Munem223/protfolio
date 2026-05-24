export default function Projects() {
  const projects = [
    {
      title: "KeenKeeper – Keep Your Friendships Alive",
      description: "Modern friendship management platform that helps users keep relationships alive by tracking last contact dates, setting goals, and logging interactions.",
      tech: ["Next.js", "React.js", "Tailwind CSS", "Recharts"]
    },
    {
      title: "TilesGallery – Discover Your Perfect Aesthetic",
      description: "Beautiful tile showcase platform where users explore high-quality ceramic, porcelain, and designer tiles with detailed specifications.",
      tech: ["Next.js", "Tailwind CSS", "DaisyUI", "MongoDB"]
    },
    {
      title: "BookNest – Online Book Borrowing Platform",
      description: "Modern digital library platform allowing users to discover, filter, search, and borrow books seamlessly.",
      tech: ["Next.js", "Tailwind CSS", "MongoDB", "BetterAuth"]
    },
    {
      title: "DocAppoint – Doctor Appointment Manager",
      description: "Doctor appointment booking system with private dashboard, role-based authentication, and secure profile management.",
      tech: ["Next.js", "Tailwind CSS", "MongoDB", "Swiper.js"]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-3xl font-bold">&lt;</span>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Projects</h2>
          <span className="text-primary text-3xl font-bold">/&gt;</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:border-primary transition-all group"
            >
              {/* Fake Project Preview */}
              <div className="h-56 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                📱
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 text-xs font-medium bg-slate-100 text-slate-700 rounded-2xl"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}