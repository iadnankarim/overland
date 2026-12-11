"use client";

// Fitting page "Parts our workshop fits": the same carousel as the home "Just arrived" row (shadcn
// Carousel, 4 cards on desktop, round prev/next buttons in the heading) with the same .pc-* card look.
import Link from "next/link";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

type FitPart = { name: string; img: string; desc: string };

const PARTS: FitPart[] = [
  { name: "Lights", img: "/assets/categories/lights.jpg", desc: "Headlights, tail lights, fog and driving lights." },
  { name: "Bull bars & body", img: "/assets/categories/bullbars.jpg", desc: "Bull bars, bumpers, doors, bonnets and guards." },
  { name: "Mirrors", img: "/assets/products/mirror.jpg", desc: "Side mirrors, including power fold and indicators." },
  { name: "Suspension", img: "/assets/categories/suspension.jpg", desc: "Coil-overs, struts, leaf springs and control arms." },
  { name: "Wheels & tyres", img: "/assets/categories/wheels.jpg", desc: "Alloy and steel wheels, tyres and spare carriers." },
  { name: "Radiators", img: "/assets/products/radiator.jpg", desc: "Radiators, fans, shrouds and intercoolers." },
];

export default function FitPartsCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section className="fp" aria-labelledby="fp-title">
      <div className="fp-head">
        <div>
          <span className="fp-eyebrow">What we fit</span>
          <h2 id="fp-title" className="fp-title">
            Parts our workshop fits
          </h2>
          <p className="fp-sub">Not sure about your part? Ask us on WhatsApp before you buy.</p>
        </div>
        <div className="fp-controls">
          <button type="button" className="mk-nav" aria-label="Previous parts" disabled={!canPrev} onClick={() => api?.scrollPrev()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="mk-nav is-next" aria-label="Next parts" disabled={!canNext} onClick={() => api?.scrollNext()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <Carousel opts={{ align: "start", slidesToScroll: "auto", containScroll: "trimSnaps" }} setApi={setApi}>
        <CarouselContent className="-ml-5">
          {PARTS.map((p) => (
            <CarouselItem key={p.name} className="basis-[84%] pl-5 min-[560px]:basis-1/2 min-[900px]:basis-1/3 min-[1100px]:basis-1/4">
              <article className="pc-card">
                <Link href="/categories/lights" className="pc-media" style={{ display: "block" }} tabIndex={-1} aria-hidden="true">
                  <img src={p.img} alt="" loading="lazy" decoding="async" draggable={false} />
                  <span className="pc-badge">Fitted at our yard</span>
                </Link>
                <div className="pc-info">
                  <h3 className="pc-title">{p.name}</h3>
                  <p className="pc-desc">{p.desc}</p>
                </div>
                <div className="pc-foot">
                  <span className="fp-note">
                    <i aria-hidden="true" />
                    Fitting available
                  </span>
                  <Link href="/categories/lights" className="pc-btn fp-btn" aria-label={`Shop ${p.name}`}>
                    Shop parts
                  </Link>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
