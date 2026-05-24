export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <span className="text-3xl font-bold tracking-tighter">
              <span className="text-primary">M</span>unem
            </span>
            <p className="text-slate-400 mt-2">Full Stack Developer</p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-400">
              © 2026 MD. Munem Shahriar. All Rights Reserved.
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Built with React.js + Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}