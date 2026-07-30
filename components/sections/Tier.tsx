import { tier } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { Eyebrow } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { Placeholder, TextWithTBD } from "@/components/primitives/Placeholder";
import { iconMap, type IconKey } from "@/components/primitives/icons";

export function Tier() {
  return (
    <Section id="tier" className="bg-ink text-inverse">
      <Reveal>
        <Eyebrow>{tier.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 max-w-[26ch] text-[clamp(1.625rem,3.4vw,2.375rem)] tracking-[-0.02em] text-balance text-white">
          {tier.heading}
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mt-5 max-w-[68ch] text-[clamp(0.9375rem,1.3vw,1.0625rem)] text-inverse-muted">
          {tier.ledeBefore}
          <Placeholder />
          {tier.ledeAfter}
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {tier.cards.map((c, i) => {
          const Icon = iconMap[c.icon as IconKey];
          return (
            <Reveal
              key={c.heading}
              delay={i * 0.06}
              className={c.span === "wide" ? "sm:col-span-2" : undefined}
            >
              <div className="h-full rounded-[3px] border border-white/12 bg-ink-2 p-6">
                <Icon aria-hidden="true" className="size-5 text-accent" />
                <h3 className="mt-4 text-base font-semibold text-white">{c.heading}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-inverse-muted">{c.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/12 pt-6">
        {tier.strip.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-inverse-muted"
          >
            <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
            {item.includes("{TBD}") ? <TextWithTBD text={item} /> : item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
