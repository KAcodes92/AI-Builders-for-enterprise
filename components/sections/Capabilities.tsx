import { capabilities } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Strip } from "@/components/primitives/Strip";
import { Reveal } from "@/components/primitives/Reveal";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Capabilities() {
  return (
    <Section id="capabilities">
      <SectionHeader
        eyebrow={capabilities.eyebrow}
        heading={capabilities.heading}
        lede={capabilities.lede}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {capabilities.pillars.map((p, i) => {
          const Icon = iconMap[p.icon as IconKey];
          return (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="h-full rounded-[3px] border border-rule bg-surface p-6">
                <Icon aria-hidden="true" className="size-5 text-accent" />
                <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                  {p.name}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em]">{p.heading}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-4 space-y-1.5 border-t border-rule pt-4">
                  {p.list.map((item) => (
                    <li key={item} className="text-[13px] text-body">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Strip items={capabilities.strip} />
    </Section>
  );
}
