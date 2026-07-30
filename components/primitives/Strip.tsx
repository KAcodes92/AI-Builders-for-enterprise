export function Strip({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-rule pt-6">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-muted"
        >
          <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}
