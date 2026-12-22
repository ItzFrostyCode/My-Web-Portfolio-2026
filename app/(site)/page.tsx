import { Hero } from "@/components/site/Hero";
import { Work } from "@/components/site/Work";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Collaborate } from "@/components/site/Collaborate";
import { Faq } from "@/components/site/Faq";
import { ContactCta } from "@/components/site/ContactCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      <Services />
      <Process />
      <Collaborate />
      <Faq />
      <ContactCta />
    </main>
  );
}
