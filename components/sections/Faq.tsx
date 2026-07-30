import { faq } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { TextWithTBD } from "@/components/primitives/Placeholder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  return (
    <Section id="faq">
      <SectionHeader eyebrow={faq.eyebrow} heading={faq.heading} />
      <Reveal delay={0.1}>
        <Accordion type="single" collapsible className="mt-10">
          {faq.items.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>
                {item.a.includes("{TBD}") ? <TextWithTBD text={item.a} /> : item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
