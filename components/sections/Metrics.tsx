import { metrics } from "@/lib/content";
import { iconMap, type IconKey } from "@/components/primitives/icons";
import { Counter } from "@/components/primitives/Counter";
import { Placeholder } from "@/components/primitives/Placeholder";
import { Reveal } from "@/components/primitives/Reveal";

export function Metrics() {
  return (
    <div className="mt-16 grid grid-cols-2 gap-6 border-t border-rule pt-10 sm:grid-cols-4 lg:mt-20">
      {metrics.map((m, i) => {
        const Icon = iconMap[m.icon as IconKey];
        return (
          <Reveal key={m.label} delay={i * 0.05}>
            <div>
              <Icon aria-hidden="true" className="size-4 text-accent" />
              <p className="mt-3 text-[clamp(1.375rem,2.6vw,1.875rem)] font-semibold tracking-[-0.02em] text-body">
                {m.value !== null ? (
                  <Counter value={m.value} suffix={m.suffix ?? ""} />
                ) : (
                  <Placeholder />
                )}
              </p>
              <p className="mt-1 text-[13px] text-muted">{m.label}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
