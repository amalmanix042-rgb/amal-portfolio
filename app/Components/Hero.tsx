"use client"
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [stars, setStars] = useState<{top: string, left: string, duration: string}[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 50 }).map(() => ({
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      duration: Math.random() * 3 + 2 + 's'
    }));
    setStars(generatedStars);
  }, []);

  // Cleaned up: Spacing and Corners are here, animations are in the CSS class
const btnClasses = "px-5 py-1.5 rounded-[14px] flex items-center justify-center transition-all glow-button relative z-10";  return (
    <section className="relative min-h-screen bg-[#050505] text-white flex flex-col items-center pt-16 px-6 overflow-hidden">
      
      {/* Background Starfield & Shooting Star Streaks */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star, i) => (
          <div key={i} className="star absolute bg-white rounded-full"
            style={{ width: '1px', height: '1px', top: star.top, left: star.left, // @ts-ignore 
            '--duration': star.duration }}
          />
        ))}
        {/* Shooting Stars (Line-style) */}
        <div className="shooting-star-streak z-0" style={{ top: '15%', right: '20%', // @ts-ignore
         '--delay': '1s' }} />
        <div className="shooting-star-streak z-0" style={{ top: '45%', left: '10%', // @ts-ignore
         '--delay': '5s', transform: 'rotate(135deg)' }} />
      </div>

      {/* 1 & 2. TOP NAV: CENTERED MAX-WIDTH & UNIFORM BUTTONS */}
      <div className="w-full max-w-[1100px] flex justify-between items-end z-20 mb-8">
        <div className="flex flex-col">
          <h2 className="text-2xl font-semibold tracking-tight text-white leading-none opacity-70">Amal EM</h2>
<p className="text-[12px] text-gray-500 tracking-[0.1em] font-regular mt-1.5">
  UI UX Designer
</p>        </div>

        <div className="flex gap-3 items-center">
  <button className={btnClasses}>
    <span>Work</span>
  </button>
  
  <button className={btnClasses}>
    <span>Resume</span>
  </button>
  
  <button className={btnClasses}>
    <span>Contact</span>
  </button>
</div>
      </div>

      {/* 4. AVATAR: RESTORED LARGE SCALE & HALO */}
<motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="relative z-10 mb-16"
>
  <div className="relative group">
    {/* Atmospheric Glow */}
    <div className="absolute -inset-1 bg-white/5 rounded-full blur-xl group-hover:opacity-100 transition duration-1000"></div>

    {/* The Main Circular Frame (Ring) */}
    <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border border-white/10 ring-[12px] ring-white/[0.03] shadow-[0_0_50px_rgba(255,255,255,0.05)]">
      
      {/* THE KEY CHANGE: 
        1. Added 'overflow-hidden' here instead of the outer div.
        2. Added 'bg-black' to ensure the top is black as the image moves.
        3. Added 'w-full h-full' to make this new container the right size.
      */}
     <div className="w-full h-full rounded-full overflow-hidden bg-black relative">
  <img 
  src="/avatar.jpg" 
  alt="Amal EM" 
  className="w-full h-full grayscale transition-transform duration-300 transform scale-110 translate-y-8 object-contain"
/>
</div>
    </div>
  </div>
</motion.div>

      {/* 5. TEXT: SEMI-BOLD VS REGULAR & CORRECTED GLYPHS */}
      <div className="z-10 text-center max-w-4xl px-4 mb-12">
        <h1 className="text-4xl md:text-5xl leading-[1.15] tracking-tight text-white font-light">
          Hi, I’m <span className="font-semibold">Amal</span> 
          <span className="inline-block ml-2 text-100xl opacity-100">💫</span>
          <span className="mx-2 font-regular text-white/100">I </span> 
          <span style={{ fontFamily: 'serif' }} className="italic font-normal">Design Experiences</span>
          <br />
          <span className="block mt-4">
            that <span className="font-semibold">simplify</span> peoples life
          </span>
        </h1>
      </div>

     {/* 3. OPEN TO WORK: PERMANENT GLOW EFFECT */}
{/* 3. OPEN TO WORK: REFINED GLOW PILL */}
<div className="mt-0 z-10">
  <div className="glow-pill-emerald px-4 py-3 rounded-full text-ms tracking-wide">
    <span className="flex items-center gap-3">
      {/* Pulsing Dot */}
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      Open to Work
    </span>
  </div>
</div>

    </section>
  );
}