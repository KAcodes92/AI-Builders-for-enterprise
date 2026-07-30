import { footer } from "@/lib/content";
import { Wrap } from "@/components/primitives/Section";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-surface py-14">
      <Wrap className="flex flex-col gap-10 sm:flex-row sm:justify-between">
        <div>
          <p className="font-[family-name:var(--font-display)] text-base font-bold">
            {footer.brand}
          </p>
          <p className="mt-1 text-[13px] text-muted">{footer.brandTag}</p>
          <p className="mt-6 max-w-[40ch] text-[13px] leading-relaxed text-muted">
            {footer.legal}
          </p>
          <ul className="mt-4 flex gap-5">
            {footer.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-[12px] text-muted underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-[320px]">
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em]">
            {footer.newsletterHeading}
          </p>
          <p className="mt-2 text-[13px] text-muted">{footer.newsletterBody}</p>
          <form className="mt-4 flex gap-2">
            <input
              type="email"
              required
              placeholder={footer.inputPlaceholder}
              className="h-10 flex-1 rounded-[3px] border border-rule bg-paper px-3 text-[13px] outline-none focus-visible:border-accent"
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-[3px] bg-ink px-4 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em] text-inverse"
            >
              {footer.submit}
            </button>
          </form>
        </div>
      </Wrap>
    </footer>
  );
}
