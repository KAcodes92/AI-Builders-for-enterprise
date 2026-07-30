import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Capabilities } from "@/components/sections/Capabilities";
import { Roles } from "@/components/sections/Roles";
import { Network } from "@/components/sections/Network";
import { Tier } from "@/components/sections/Tier";
import { Screening } from "@/components/sections/Screening";
import { Engagement } from "@/components/sections/Engagement";
import { Modernize } from "@/components/sections/Modernize";
import { Orchestrate } from "@/components/sections/Orchestrate";
import { Stakeholders } from "@/components/sections/Stakeholders";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

/**
 * Section order is identical to the approved HTML build and must not change:
 * hero → capability model → roles → network → tier → screening → engagement
 * → modernize → orchestrate → stakeholders → faq → cta.
 */
export default function Page() {
  return (
    <div id="top">
      <Nav />
      <main id="main">
        <Hero />
        <Capabilities />
        <Roles />
        <Network />
        <Tier />
        <Screening />
        <Engagement />
        <Modernize />
        <Orchestrate />
        <Stakeholders />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
