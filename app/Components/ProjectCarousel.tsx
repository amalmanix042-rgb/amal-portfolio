"use client"

const projects = [
  { id: 1, src: "/project1.jpg", alt: "Project 1" },
  { id: 2, src: "/project2.jpg", alt: "Project 2" },
  { id: 3, src: "/project3.jpg", alt: "Project 3" },
  { id: 4, src: "/project4.jpg", alt: "Project 4" },
  { id: 5, src: "/project5.jpg", alt: "Project 5" },
  { id: 6, src: "/project6.jpg", alt: "Project 6" },
];

export default function ProjectCarousel() {
  // We double the array to create the seamless infinite loop
  const duplicatedProjects = [...projects, ...projects];

  return (
  <section className="relative py-24 bg-[#050505] overflow-hidden">
    {/* Gradient Overlays for the edges */}
    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="flex whitespace-nowrap">
  <div className="flex animate-scroll hover:[animation-play-state:paused]">
    {duplicatedProjects.map((project, index) => (
      <div 
        key={index} 
        className="inline-block px-4 transition-transform duration-500 hover:scale-[1.02]"
      >
        {/* SIZE CONTROLS: Change w- and h- below */}
        <div className="w-[300px] md:w-[500px] h-[225px] md:h-[360px] rounded-[32px] overflow-hidden border border-white/[0.08] bg-[#0A0A0A]">
          <img 
            src={project.src} 
            alt={project.alt} 
            className="w-full h-full object-cover transition-all duration-700" 
            /* Removed 'grayscale' from the class above */
          />
        </div>
      </div>
    ))}
  </div>
</div>
    </section>
  );
}