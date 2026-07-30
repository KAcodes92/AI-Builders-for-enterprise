import { Reveal } from "@/components/primitives/Reveal";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  heading,
  lede,
}: {
  eyebrow: string;
  heading: string;
  lede?: string;
}) {
  return (
    <div className="max-w-[64ch]">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 text-[clamp(1.625rem,3.4vw,2.375rem)] tracking-[-0.02em] text-balance">
          {heading}
        </h2>
      </Reveal>
      {lede ? (
        <Reveal delay={0.12}>
          <p className="mt-5 text-[clamp(0.9375rem,1.3vw,1.0625rem)] text-muted">{lede}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
