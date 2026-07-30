import { nav } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Wrap } from "@/components/primitives/Section";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur">
      <Wrap className="flex h-14 items-center justify-between sm:h-16 lg:h-[76px]">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[-0.01em]">
            {nav.brandName}
          </span>
          <span className="hidden font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted sm:inline">
            {nav.brandTag}
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.08em] text-muted transition-colors hover:text-body"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild size="default">
          <a href="#consult">{nav.cta}</a>
        </Button>
      </Wrap>
    </header>
  );
}
