export default function Education() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-3xl font-bold">&lt;</span>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Education</h2>
          <span className="text-primary text-3xl font-bold">/&gt;</span>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-4 border-primary pl-8">
            {/* Current Degree */}
            <div className="mb-12">
              <div className="absolute -left-[9px] top-2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900">B.Sc. in Computer Science and Engineering</h3>
                    <p className="text-lg text-slate-600">Varendra University</p>
                  </div>
                  <span className="px-5 py-2 bg-primary/10 text-primary text-sm font-medium rounded-2xl">Ongoing</span>
                </div>
                <p className="text-slate-600 mt-4">
                  Focused on software development, algorithms, database systems, and modern web technologies.
                </p>
              </div>
            </div>

            {/* You can add Higher Secondary here later if you want */}
          </div>
        </div>
      </div>
    </section>
  );
}