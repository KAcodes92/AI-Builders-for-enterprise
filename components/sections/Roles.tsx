import { roles } from "@/lib/content";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function Roles() {
  return (
    <Section id="roles" className="bg-surface">
      <SectionHeader eyebrow={roles.eyebrow} heading={roles.heading} lede={roles.lede} />

      <Reveal delay={0.1}>
        <div className="mt-10 hidden overflow-hidden rounded-[3px] border border-rule sm:block">
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-16 z-10 bg-ink text-inverse lg:top-[76px]">
              <tr>
                <th className="px-5 py-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em]">
                  {roles.columns.role}
                </th>
                <th className="px-5 py-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em]">
                  {roles.columns.scope}
                </th>
              </tr>
            </thead>
            <tbody>
              {roles.rows.map((r) => (
                <tr key={r.role} className="border-t border-rule bg-paper">
                  <td className="w-[280px] px-5 py-4 align-top text-sm font-semibold text-body">
                    {r.role}
                  </td>
                  <td className="px-5 py-4 align-top text-[14px] leading-relaxed text-muted">
                    {r.scope}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <Accordion type="single" collapsible className="mt-10 sm:hidden">
          {roles.rows.map((r) => (
            <AccordionItem key={r.role} value={r.role}>
              <AccordionTrigger>{r.role}</AccordionTrigger>
              <AccordionContent>{r.scope}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="mt-10">
          <Button asChild variant="ghost" size="lg">
            <a href="#consult">{roles.cta}</a>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
