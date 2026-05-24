export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-3xl font-bold">&lt;</span>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">About Me</h2>
          <span className="text-primary text-3xl font-bold">/&gt;</span>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="md:col-span-7 space-y-6 text-lg text-slate-700">
            <p>
              Hi I'm <span className="text-primary font-semibold">Munem</span>, a passionate and dedicated full-stack developer 
              with a love for building clean, efficient, and user-friendly web applications.
            </p>
            <p>
              My programming journey started with curiosity during my early college days, and over the years, 
              it has turned into a full-blown passion.
            </p>
            <p>
              From solving logical backend problems to designing beautiful frontends, I thrive in full-stack development.
            </p>
            <p className="italic text-slate-600">
              I believe that technology should not only work — it should feel great to use. That's why I pay close attention 
              to both functionality and user experience.
            </p>
          </div>

          {/* Profile Picture */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-primary to-accent rounded-3xl blur-2xl opacity-20" />
              <img
                src="/assets/me.jpeg"
                alt="MD. Munem Shahriar"
                className="w-80 h-80 object-cover rounded-3xl border-4 border-white shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}