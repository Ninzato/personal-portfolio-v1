import Hero from "@/components/hero";
import Projects from "@/components/projects";
import Services from "@/components/services";
import Process from "@/components/process";
import Experience from "@/components/experience";
import About from "@/components/about";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <div className="space-y-12 sm:space-y-16">
      <Hero />
      <Projects />
      <Services />
      <Process />
      <Experience />
      <About />
      <Contact />
    </div>
  );
}
