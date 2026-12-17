import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";

const Projects = dynamic(() =>
  import("@/components/sections/Projects").then((m) => m.Projects)
);
const PersonaSwitcher = dynamic(() =>
  import("@/components/sections/PersonaSwitcher").then((m) => m.PersonaSwitcher)
);
const Testimonials = dynamic(() =>
  import("@/components/sections/Testimonials").then((m) => m.Testimonials)
);
const FAQ = dynamic(() =>
  import("@/components/sections/FAQ").then((m) => m.FAQ)
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((m) => m.Contact)
);

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <PersonaSwitcher />
      <Testimonials />
      <About />
      <Stats />
      <FAQ />
      <Contact />
    </main>
  );
}
