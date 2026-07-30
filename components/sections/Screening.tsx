import { screening } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Strip } from "@/components/primitives/Strip";
import { Reveal } from "@/components/primitives/Reveal";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Screening() {
  return (
    <Section id="screening">
      <SectionHeader eyebrow={screening.eyebrow} heading={screening.heading} lede={screening.lede} />
      <ol className="mt-12 grid gap-6 sm:grid-cols-3">
        {screening.steps.map((s, i) => {
          const Icon = iconMap[s.icon as IconKey];
          return (
            <Reveal key={s.n} delay={i * 0.08}>
              <li className="rounded-[3px] border border-rule p-6">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted">
                  {s.n}
                </span>
                <Icon aria-hidden="true" className="mt-3 size-5 text-accent" />
                <h3 className="mt-3 text-base font-semibold">{s.heading}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{s.body}</p>
              </li>
            </Reveal>
          );
        })}
      </ol>
      <Strip items={screening.strip} />
    </Section>
  );
}
