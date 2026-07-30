"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/primitives/Section";
import { Eyebrow } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { iconMap, type IconKey } from "@/components/primitives/icons";
import { Metrics } from "./Metrics";

/**
 * Ambient background: a hairline grid on a soft radial wash, both fading out
 * before they reach the copy. No particles — at this contrast they read as
 * dust on the screen rather than atmosphere, and they cost main-thread time.
 */
function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-rule) 1px, transparent 1px), linear-gradient(to bottom, var(--color-rule) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(120% 80% at 78% 8%, #000 0%, transparent 68%)",
          WebkitMaskImage:
            "radial-gradient(120% 80% at 78% 8%, #000 0%, transparent 68%)",
        }}
      />
      <div
        className="absolute -right-[10%] -top-[30%] size-[820px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "var(--color-accent)" }}
      />
    </div>
  );
}

function LiveDot() {
  return (
    <span className="relative flex size-1.5">
      <span className="absolute inline-flex size-full rounded-full bg-verified animate-pulse-ring" />
      <span className="relative inline-flex size-1.5 rounded-full bg-verified" />
    </span>
  );
}

function DashboardCard() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="group relative rounded-[3px] bg-ink text-inverse shadow-[0_1px_2px_rgba(11,15,23,0.08),0_12px_32px_-12px_rgba(11,15,23,0.28)] transition-shadow duration-500 hover:shadow-[0_1px_2px_rgba(11,15,23,0.10),0_28px_60px_-20px_rgba(11,15,23,0.42)]"
    >
      {/* Accent hairline that draws in on hover — the card's only border motion. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out group-hover:scale-x-100"
      />

      <header className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-4">
        <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.14em] text-white">
          {hero.panel.title}
        </span>
        <span className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-verified">
          <LiveDot />
          {hero.panel.status}
        </span>
      </header>

      <dl className="px-5 pb-4 pt-2">
        {hero.panel.rows.map((row, i) => {
          const Icon = iconMap[row.icon as IconKey];
          return (
            <motion.div
              key={row.k}
              initial={reduced ? false : { opacity: 0, x: -6 }}
              animate={reduced ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.05, ease: "easeOut" }}
              className="grid grid-cols-[20px_minmax(96px,132px)_1fr] items-baseline gap-x-3.5 border-b border-white/8 py-3 last:border-b-0"
            >
              <Icon
                aria-hidden="true"
                className="size-3.5 translate-y-0.5 text-inverse-muted transition-colors duration-300 group-hover:text-accent"
              />
              <dt className="font-[family-name:var(--font-mono)] text-[10.5px] uppercase tracking-[0.13em] text-inverse-muted">
                {row.k}
              </dt>
              <dd className="text-sm leading-snug text-white">{row.v}</dd>
            </motion.div>
          );
        })}
      </dl>

      <footer className="flex flex-wrap justify-between gap-3 rounded-b-[3px] bg-ink-2 px-5 py-3.5 font-[family-name:var(--font-mono)] text-[10.5px] uppercase tracking-[0.14em] text-inverse-muted">
        <span>{hero.panel.footLeft}</span>
        <span>
          {hero.panel.footRightLabel}{" "}
          <b className="font-bold text-verified">{hero.panel.footRightValue}</b>
        </span>
      </footer>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate pt-14 sm:pt-16 lg:pt-[92px]">
      <HeroBackground />
      <Wrap>
        <div className="grid items-start gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[68px]">
          <div>
            <Reveal>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-5 max-w-[15ch] text-[clamp(2.125rem,4.9vw,3.625rem)] tracking-[-0.03em] text-balance">
                {hero.heading}
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[56ch] text-[clamp(0.9375rem,1.5vw,1.09375rem)] text-muted">
                {hero.lede}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#consult">
                    {hero.ctaPrimary}
                    <ArrowRight data-arrow aria-hidden="true" className="size-4" />
                  </a>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <a href="#capabilities">{hero.ctaSecondary}</a>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-[18px] font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-muted">
                {hero.note}
              </p>
            </Reveal>
          </div>

          <DashboardCard />
        </div>

        <Metrics />
      </Wrap>
    </section>
  );
}
