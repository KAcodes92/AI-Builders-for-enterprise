import { finalCta } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { Eyebrow } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <Section id="consult" className="bg-ink text-inverse">
      <div className="mx-auto max-w-[52ch] text-center">
        <Reveal>
          <Eyebrow>{finalCta.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.5rem)] tracking-[-0.02em] text-balance text-white">
            {finalCta.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 text-[15px] text-inverse-muted">{finalCta.lede}</p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <a href="#top">{finalCta.cta}</a>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mt-6 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-inverse-muted">
            {finalCta.ref}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
