import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type QA = { q: string; a: string };

export function Faq({ items, title = "Häufige Fragen" }: { items: QA[]; title?: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-8 text-[clamp(34px,4vw,48px)]">{title}</h2>
      <Accordion type="single" collapsible>
        {items.map((i) => (
          <AccordionItem key={i.q} value={i.q}>
            <AccordionTrigger>{i.q}</AccordionTrigger>
            <AccordionContent>{i.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </div>
  );
}
