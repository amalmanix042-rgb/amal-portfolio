export default function ServicesSection() {
  return (
    <section className="py-20 px-6 md:px-40 max-w-200xl mx-auto bg-[#050505] font-['League_Spartan']">
      <h2 className="text-stone-500 text-sm font-semibold tracking-[0.2em] uppercase mb-12">Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white text-xl font-bold mb-4">UX Research</h3>
          <p className="text-stone-400 font-light leading-relaxed">
            Conducting user interviews, journey mapping, and competitive analysis to ground designs in real human behavior.
          </p>
        </div>
        <div>
          <h3 className="text-white text-xl font-bold mb-4">UI & Interaction</h3>
          <p className="text-stone-400 font-light leading-relaxed">
            Building high-fidelity prototypes and design systems in Figma that are handoff-ready and developer-friendly.
          </p>
        </div>
        <div>
          <h3 className="text-white text-xl font-bold mb-4">Product Strategy</h3>
          <p className="text-stone-400 font-light leading-relaxed">
            Blending my business background (B.Com) with design to ensure user experiences drive actual business growth.
          </p>
        </div>
      </div>
    </section>
  );
}