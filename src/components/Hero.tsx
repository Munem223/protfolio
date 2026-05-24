import { useEffect, useState } from 'react';

const roles = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "UI/UX Designer"];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole(prev => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let i = 0;
    const text = roles[currentRole];
    setDisplayText("");
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1));
        i++;
      } else clearInterval(timer);
    }, 80);
    return () => clearInterval(timer);
  }, [currentRole]);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-none">
            Hi, I'm <span className="text-primary">Munem</span>
          </h1>

          <div className="h-24">
            <h2 className="text-5xl md:text-6xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              {displayText}<span className="animate-pulse text-accent">|</span>
            </h2>
          </div>

          <p className="text-2xl text-slate-600">Passionate about Development!</p>

          <div className="flex gap-4">
            <button className="px-8 py-4 bg-primary text-white rounded-3xl font-semibold hover:bg-cyan-400 transition-all text-lg">
              Download Resume
            </button>
            <button className="px-8 py-4 border-2 border-accent text-accent rounded-3xl font-semibold hover:bg-accent hover:text-white transition-all text-lg">
              Let's Talk
            </button>
          </div>
        </div>

        {/* Profile Picture */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl opacity-30" />
            <img
              src="/assets/profile.jpeg"
              alt="Munem"
              className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-full border-8 border-white shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}