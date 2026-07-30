import { engagement } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Strip } from "@/components/primitives/Strip";
import { Reveal } from "@/components/primitives/Reveal";
import { Badge } from "@/components/ui/badge";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Engagement() {
  return (
    <Section id="engagement" className="bg-surface">
      <SectionHeader
        eyebrow={engagement.eyebrow}
        heading={engagement.heading}
        lede={engagement.lede}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {engagement.cards.map((c, i) => {
          const Icon = iconMap[c.icon as IconKey];
          return (
            <Reveal key={c.heading} delay={i * 0.06}>
              <div className="h-full rounded-[3px] border border-rule bg-paper p-6">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" className="size-5 text-accent" />
                  <Badge>{c.chip}</Badge>
                </div>
                <h3 className="mt-4 text-base font-semibold">{c.heading}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{c.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Strip items={engagement.strip} />
    </Section>
  );
}
