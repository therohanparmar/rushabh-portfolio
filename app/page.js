import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Awards from "@/components/Awards";
import Work from "@/components/Work";
import Contact from "@/components/Contact";

// One-page site: every section is driven by data/content.json.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Awards />
      <Work />
      <Contact />
    </>
  );
}
