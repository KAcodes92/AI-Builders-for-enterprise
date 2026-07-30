import { stakeholders } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Stakeholders() {
  return (
    <Section id="stakeholders">
      <SectionHeader eyebrow={stakeholders.eyebrow} heading={stakeholders.heading} />
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {stakeholders.personas.map((p, i) => {
          const Icon = iconMap[p.icon as IconKey];
          return (
            <Reveal key={p.heading} delay={i * 0.06}>
              <div className="h-full rounded-[3px] border border-rule p-6">
                <Icon aria-hidden="true" className="size-5 text-accent" />
                <h3 className="mt-4 text-base font-semibold">{p.heading}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
