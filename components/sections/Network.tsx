import { network } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Strip } from "@/components/primitives/Strip";
import { Reveal } from "@/components/primitives/Reveal";
import { TextWithTBD } from "@/components/primitives/Placeholder";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Network() {
  return (
    <Section id="network">
      <SectionHeader eyebrow={network.eyebrow} heading={network.heading} lede={network.lede} />
      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {network.stages.map((s, i) => {
          const Icon = iconMap[s.icon as IconKey];
          return (
            <Reveal key={s.name} delay={i * 0.06}>
              <li className="rounded-[3px] border border-rule p-5">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon aria-hidden="true" className="mt-3 size-5 text-accent" />
                <h3 className="mt-3 text-base font-semibold">{s.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {s.hasTbd ? <TextWithTBD text={s.body} /> : s.body}
                </p>
              </li>
            </Reveal>
          );
        })}
      </ol>
      <Strip items={network.strip} />
    </Section>
  );
}
