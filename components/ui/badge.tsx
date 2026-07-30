import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border border-rule px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] uppercase tracking-[0.1em] text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
