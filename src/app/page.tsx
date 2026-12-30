import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import AIPlayground from "@/components/sections/AIPlayground";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <FeaturedProjects />
      <Skills />
      <Experience />
      <AIPlayground />
    </>
  );
}
