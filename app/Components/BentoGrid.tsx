"use client";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "KSRTC Swift",
    category: "UX Case Study - App",
    description: "Redesigning bus booking into a seamless experience",
    image: "/project7.jpg", 
    glowColor: "bg-orange-500", // Tailwind class for orange
    accentColor: "group-hover:border-orange-500 group-hover:text-orange-500", // Hover colors
  },
  {
    id: 2,
    title: "Boogle",
    category: "UX CASE STUDY – APP",
    description: "Simplifying sustainable shopping with trust & clarity",
    image: "/project8.jpg", 
    glowColor: "bg-[#1eb707]", // Custom green for blobs
    accentColor: "group-hover:border-[#1eb707] group-hover:text-[#1eb707]", // Custom green for arrow
  },
  {
    id: 3,
    title: "Coming Soon",
    category: "Project 03",
    description: "Stay tuned for more updates",
    image: "", // Leave blank for now
    glowColor: "bg-zinc-500",
    accentColor: "group-hover:border-zinc-500 group-hover:text-zinc-500",
  },
  {
    id: 4,
    title: "Coming Soon",
    category: "Project 04",
    description: "Stay tuned for more updates",
    image: "", // Leave blank for now
    glowColor: "bg-zinc-500",
    accentColor: "group-hover:border-zinc-500 group-hover:text-zinc-500",
  },
];

export default function BentoGrid() {
  return (
    <section className="py-1 px-40 max-w-200xl mx-auto bg-[#050505] font-['League_Spartan']">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {projects.map((project) => (
          <div key={project.id} className="group relative h-[550px] flex flex-col items-center justify-end overflow-visible">
            
            {/* 1. BRAND GLOW BLOBS - Now using project.glowColor */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-0">
              <div className={`w-40 h-[400px] absolute left-[20%] rotate-[-7deg] ${project.glowColor} rounded-[30px] blur-[150px] opacity-50`} />
              <div className={`w-40 h-[400px] absolute right-[20%] rotate-[9.5deg] ${project.glowColor} rounded-[30px] blur-[150px] opacity-50`} />
            </div>

            {/* 2. THE LARGE MOCKUP */}
<div className="absolute inset-0 flex items-center justify-center pb-20 z-10">
  <div className="relative w-full flex justify-center">
    {/* This line below checks if project.image is NOT empty before showing the tag */}
    {project.image && project.image !== "" && (
      <img 
        src={project.image} 
        alt={project.title}
        className="w-[100%] h-auto transition-transform duration-1000 group-hover:scale-105 drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]" 
      />
    )}
  </div>
</div>

            {/* 3. INTEGRATED GLASS CONTAINER */}
            <div className="relative w-full z-20">
              <div className="px-6 py-6 rounded-[28px] bg-zinc-900/50 backdrop-blur-[32px] border border-white/10 flex justify-between items-end">
                <div className="flex-1">
                  <div className="inline-flex px-4 py-2 bg-neutral-900/40 rounded-xl border border-stone-800 mb-4">
                    <span className="text-stone-400 text-xs font-light tracking-widest uppercase">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-stone-200 text-3xl font-semibold tracking-tighter mb-2">
                    {project.title}
                  </h3>
                  <p className="text-stone-400 text-xl font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* 4. DYNAMIC ARROW - Now using project.accentColor */}
                <div className="flex-shrink-0 ml-4">
                  <div className={`w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${project.accentColor}`}>
                    <ArrowUpRight 
                      className={`text-stone-300 transition-all duration-500 group-hover:stroke-[3px] ${project.accentColor}`} 
                      size={24} 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div> 
        ))} 
      </div>
    </section>
  );
}