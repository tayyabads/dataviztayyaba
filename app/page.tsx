import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Experience } from "@/components/sections/experience";
import { Capabilities } from "@/components/sections/capabilities";
import { Skills } from "@/components/sections/skills";
import { Certifications } from "@/components/sections/certifications";
import { Testimonial } from "@/components/sections/testimonial";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <main className="bg-navy-950">
      <Hero />
      <Work />
      <Experience />
      <Capabilities />
      <Skills />
      <Certifications />
      <Testimonial />
      <Contact />
    </main>
  );
}
