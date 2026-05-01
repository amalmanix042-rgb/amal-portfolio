"use client";
import { motion } from "framer-motion";

const keywords = [
  { text: "User Research", top: "10%", left: "15%" },
  { text: "Wireframing", top: "40%", left: "5%" },
  { text: "Product Strategy", top: "75%", left: "15%" },
  { text: "Prototyping", top: "15%", right: "15%" },
  { text: "Interaction Design", top: "45%", right: "5%" },
  { text: "Information Architecture", top: "80%", right: "15%" },
];

export default function AboutSection() {
  return (
    <section className="relative h-[600px] w-full bg-[#050505] flex items-center justify-center overflow-hidden font-['League_Spartan'] px-6 md:px-40">
      {/* Floating Keywords */}
      {keywords.map((skill, index) => (
        <motion.div
          key={index}
          className="absolute hidden md:block px-6 py-3 bg-zinc-200 rounded-2xl text-black font-bold text-lg shadow-lg"
          style={{ top: skill.top, left: skill.left, right: skill.right }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: index * 0.5, ease: "easeInOut" }}
        >
          {skill.text}
        </motion.div>
      ))}

      {/* Center Text Area */}
      <div className="max-w-3xl text-center z-10">
        <h2 className="text-zinc-500 text-3xl md:text-5xl leading-tight font-medium">
          I’m a <span className="text-white font-bold">Product Designer</span> who treats user problems like a 
          <span className="text-white font-bold"> Business Case</span> and interfaces like a 
          <span className="text-white font-bold"> Canvas</span>.
        </h2>
        <p className="text-zinc-500 text-xl mt-6 font-light italic">
          If I’m not in Figma, I’m probably researching why that one button makes me irrationally angry.
        </p>
      </div>
    </section>
  );
}