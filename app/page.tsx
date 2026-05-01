import Hero from './Components/Hero';
import ProjectCarousel from './Components/ProjectCarousel'; 
import AboutSection from './Components/AboutSection';
import BentoGrid from './Components/BentoGrid';
import ExperienceSection from './Components/ExperienceSection';
import ServicesSection from './Components/ServicesSection';
import Footer from './Components/Footer';

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen">
      {/* 1. Landing Section */}
      <Hero />

      {/* 2. UI Works Carousel */}
      <ProjectCarousel />

      {/* 3. About Section (Floating Keywords) */}
      <AboutSection />

      {/* 4. Project Grid */}
      <BentoGrid />

      {/* 5. Experience & Education */}
      <ExperienceSection />

      {/* 6. Services */}
      <ServicesSection />

      {/* 7. Footer */}
      <Footer />
    </main>
  );
}