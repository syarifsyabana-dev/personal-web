import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkExperience from "@/components/WorkExperience";
import TechStack from "@/components/TechStack";
import DemoProjects from "@/components/DemoProjects";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#080c1a] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <WorkExperience />
      <TechStack />
      <DemoProjects />
      <CTA />
      <Footer />
    </main>
  );
}
