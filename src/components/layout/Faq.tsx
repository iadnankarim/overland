"use client";

// FAQ section used by the fitting and contact pages: heading and a "still have a question?" card on the
// left, shadcn/ui Accordion on the right. Styles: .fq-* in globals.css.
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type FaqItem = { q: string; a: string };

export default function Faq({
  title,
  sub,
  items,
  buttonLabel,
  buttonHref,
}: {
  title: string;
  sub: string;
  items: FaqItem[];
  buttonLabel: string;
  buttonHref: string;
}) {
  return (
    <section className="fq" aria-labelledby="fq-title">
      <div className="fq-side">
        <span className="fq-eyebrow">FAQ</span>
        <h2 id="fq-title" className="fq-title">
          {title}
        </h2>
        <p className="fq-sub">{sub}</p>
        <div className="fq-help">
          <p className="fq-help-title">Still have a question?</p>
          <p className="fq-help-text">
            Call us on <a href="tel:+61755504000">(07) 5550 4000</a>, Mon–Sat, 8am – 5pm.
          </p>
          <Link href={buttonHref} className="fq-help-btn">
            {buttonLabel}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>

      <Accordion type="single" collapsible defaultValue="q0" className="fq-list">
        {items.map((item, i) => (
          <AccordionItem key={item.q} value={`q${i}`} className="fq-item">
            <AccordionTrigger className="fq-trigger">
              <span className="fq-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="fq-q">{item.q}</span>
            </AccordionTrigger>
            <AccordionContent className="fq-answer">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
