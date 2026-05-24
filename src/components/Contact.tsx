export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-primary text-3xl font-bold">&lt;</span>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Contact Me</h2>
          <span className="text-primary text-3xl font-bold">/&gt;</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side Info */}
          <div className="space-y-8">
            <h3 className="text-3xl font-semibold text-slate-900">Get in Touch</h3>
            <p className="text-lg text-slate-600">
              Feel free to reach out for collaborations, project discussions, or just to say hello.
            </p>

            <div className="space-y-6">
              <div>
                <p className="font-medium text-slate-500">Email</p>
                <a href="mailto:munemshahriar223@gmail.com" className="text-slate-700 hover:text-primary transition-colors">
                  munemshahriar223@gmail.com
                </a>
              </div>
              <div>
                <p className="font-medium text-slate-500">Address</p>
                <p className="text-slate-700">Upashohor, 6631, Rajshahi, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8">
            <form className="space-y-6">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl focus:outline-none focus:border-primary transition-colors"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl focus:outline-none focus:border-primary transition-colors"
              />
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl focus:outline-none focus:border-primary transition-colors"
              />
              <textarea 
                placeholder="Your Message" 
                rows={5}
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl focus:outline-none focus:border-primary transition-colors resize-none"
              ></textarea>
              
              <button 
                type="submit"
                className="w-full bg-primary text-white py-5 rounded-3xl font-semibold hover:bg-cyan-400 transition-all text-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}