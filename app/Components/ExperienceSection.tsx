export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-6 md:px-40 max-w-200xl mx-auto bg-[#050505] font-['League_Spartan']">
      <h2 className="text-stone-500 text-sm font-semibold tracking-[0.2em] uppercase mb-12">Experience & Education</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Zidio Internship */}
        <div className="md:col-span-2 p-8 rounded-[32px] bg-zinc-900/30 border border-white/5 backdrop-blur-md">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h4 className="text-white text-2xl font-bold">UX Designer Intern</h4>
              <p className="text-[#1eb707] font-medium">Zidio Development</p>
            </div>
            <span className="text-stone-500 text-sm">Jun 2024 — Aug 2024</span>
          </div>
          <ul className="space-y-4 text-stone-400 text-lg font-light">
            <li className="flex gap-3">
              <span className="text-[#1eb707]">•</span> Resolved 80% of key pain points through iterative usability testing.
            </li>
            <li className="flex gap-3">
              <span className="text-[#1eb707]">•</span> Accelerated project delivery by 25% by streamlining design efficiency.
            </li>
          </ul>
        </div>

        {/* NIFT Education */}
        <div className="p-8 rounded-[32px] bg-zinc-900/30 border border-white/5 backdrop-blur-md flex flex-col justify-between">
          <div>
            <h4 className="text-white text-2xl font-bold">Masters in Design</h4>
            <p className="text-stone-400">NIFT Mumbai</p>
          </div>
          <div className="mt-8">
            <span className="px-3 py-1 rounded-full border border-white/10 text-xs text-stone-500">2025 — Present</span>
          </div>
        </div>
      </div>
    </section>
  );
}