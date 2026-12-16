import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechnicalStackSection } from "@/components/TechnicalStackSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0e12] text-[#f3f5f7]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <TechnicalStackSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
    </div>
  );
}
