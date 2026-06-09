import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/ui/CustomCursor";
import MouseGlow from "@/components/ui/MouseGlow";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import Experience from "@/components/Experience/Experience";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#030712] text-[#f0f2f5] selection:bg-indigo-500/30">
      <CustomCursor />
      <MouseGlow />
      <Navigation />

      {/* Main Content Area */}
      <div className="flex flex-col relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
