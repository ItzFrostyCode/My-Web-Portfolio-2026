import { Hero } from "@/components/site/Hero";
import { AboutPreview } from "@/components/site/AboutPreview";
import { Services } from "@/components/site/Services";
import { Work } from "@/components/site/Work";
import { AchievementsPreview } from "@/components/site/AchievementsPreview";
import { TestimonialQuote } from "@/components/site/TestimonialQuote";
import { Reveal } from "@/components/site/Reveal";
import { ContactCta } from "@/components/site/ContactCta";

/**
 * Home is a summary of the whole site: one short preview per nav page, in the same order
 * (About, Services, Portfolio, Achievements, Contact), each linking to its full page.
 * "How I work" and "Ways to work together" live on /services; the FAQ lives on /contact.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <Services home />
      <Work />
      <AchievementsPreview />
      <section className="mx-auto max-w-[1200px] px-6 pt-6 lg:px-10">
        <Reveal>
          <TestimonialQuote />
        </Reveal>
      </section>
      <ContactCta />
    </main>
  );
}
