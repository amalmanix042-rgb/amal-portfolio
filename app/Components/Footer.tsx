export default function Footer() {
  return (
    <footer className="pt-40 pb-20 px-6 md:px-40 bg-[#050505] font-['League_Spartan']">
      <div className="border-t border-white/10 pt-20 flex flex-col md:flex-row justify-between items-end gap-12">
        <div className="max-w-xl">
          <h2 className="text-white text-6xl font-bold tracking-tighter mb-8 leading-none">
            Ready to make an <span className="text-[#1eb707]">impact?</span>
          </h2>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.linkedin.com/in/amalux/" target="_blank" rel="noreferrer" className="px-6 py-2 rounded-full border border-white/10 text-stone-400 hover:text-white hover:border-white transition-all">LinkedIn</a>
            <a href="https://www.behance.net/amalem" target="_blank" rel="noreferrer" className="px-6 py-2 rounded-full border border-white/10 text-stone-400 hover:text-white hover:border-white transition-all">Behance</a>
            <a href="https://medium.com/@amalmanix042" target="_blank" rel="noreferrer" className="px-6 py-2 rounded-full border border-white/10 text-stone-400 hover:text-white hover:border-white transition-all">Medium</a>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-stone-500 text-sm uppercase tracking-widest mb-4">Direct Mail</p>
          <a href="mailto:amalmanix042@gmail.com" className="text-white text-2xl font-bold hover:text-[#1eb707] transition-colors">
            amalmanix042@gmail.com
          </a>
          <p className="text-stone-600 mt-8 text-sm">© 2026 Amal EM. Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}