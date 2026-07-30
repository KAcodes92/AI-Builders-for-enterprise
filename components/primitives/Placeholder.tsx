import { TBD } from "@/lib/content";

export function Placeholder({ value }: { value?: string }) {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-dashed border-muted px-2 py-0.5 font-[family-name:var(--font-mono)] text-[0.85em] font-bold uppercase tracking-[0.06em] text-muted">
      {value ?? TBD}
    </span>
  );
}

/** Splits text on the literal "{TBD}" marker and renders a Placeholder chip in its place. */
export function TextWithTBD({ text }: { text: string }) {
  const parts = text.split("{TBD}");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <Placeholder />}
        </span>
      ))}
    </>
  );
}
