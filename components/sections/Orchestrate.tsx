import { orchestrate } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { Eyebrow } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Orchestrate() {
  return (
    <Section id="orchestrate" className="bg-ink text-inverse">
      <Reveal>
        <Eyebrow>{orchestrate.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 max-w-[26ch] text-[clamp(1.625rem,3.4vw,2.375rem)] tracking-[-0.02em] text-balance text-white">
          {orchestrate.heading}
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mt-5 max-w-[68ch] text-[clamp(0.9375rem,1.3vw,1.0625rem)] text-inverse-muted">
          {orchestrate.lede}
        </p>
      </Reveal>
      <div className="mt-14 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
        {orchestrate.nodes.map((n, i) => {
          const Icon = iconMap[n.icon as IconKey];
          return (
            <Reveal key={n.label} delay={0.16 + i * 0.06}>
              <div className="flex flex-col items-center gap-3 rounded-[3px] border border-white/12 bg-ink-2 px-8 py-6">
                <Icon aria-hidden="true" className="size-6 text-accent" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-white">
                  {n.label}
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-8 text-center font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-inverse-muted">
        {orchestrate.nodeCaption}
      </p>
    </Section>
  );
}
