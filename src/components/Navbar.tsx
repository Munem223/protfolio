import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'education', 'projects', 'contact'];
      const scrollY = window.scrollY + 100;
      for (let section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollY && el.offsetTop + el.offsetHeight > scrollY) {
          setActive(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#" className="text-3xl font-bold tracking-tighter flex items-center gap-1">
          <span className="text-primary">M</span>unem
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Home', 'About', 'Skills', 'Education', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`hover:text-primary transition-colors ${active === item.toLowerCase() ? 'text-primary font-semibold' : ''}`}
            >
              {item}
            </a>
          ))}
          <a href="#" className="px-6 py-3 bg-primary text-white rounded-3xl font-semibold hover:bg-cyan-400 transition-all">
            Resume
          </a>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-3xl">☰</button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 py-8 shadow-lg">
          <div className="flex flex-col gap-6 text-lg">
            {['Home', 'About', 'Skills', 'Education', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="hover:text-primary">
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}