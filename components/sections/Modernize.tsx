"use client";

import dynamic from "next/dynamic";
import { modernize } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Strip } from "@/components/primitives/Strip";
import { Reveal } from "@/components/primitives/Reveal";
import { iconMap, type IconKey } from "@/components/primitives/icons";

const AssessmentChart = dynamic(() => import("./AssessmentChart"), {
  ssr: false,
  loading: () => (
    <div className="h-[320px] w-full animate-pulse rounded-[3px] bg-surface sm:h-[360px]" />
  ),
});

export function Modernize() {
  return (
    <Section id="modernize">
      <SectionHeader
        eyebrow={modernize.eyebrow}
        heading={modernize.heading}
        lede={modernize.lede}
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-8">
          {modernize.blocks.map((b, i) => {
            const Icon = iconMap[b.icon as IconKey];
            return (
              <Reveal key={b.kicker} delay={i * 0.08}>
                <div>
                  <Icon aria-hidden="true" className="size-5 text-accent" />
                  <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                    {b.kicker}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em]">{b.heading}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{b.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.12}>
          <div className="rounded-[3px] border border-rule p-6">
            <AssessmentChart />
          </div>
        </Reveal>
      </div>
      <Strip items={modernize.strip} />
    </Section>
  );
}
