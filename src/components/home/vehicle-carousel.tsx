"use client";

// "Shop by vehicle" on the home page: a carousel of vehicle cards (shadcn/ui Carousel on Embla).
// Ford Ranger and Toyota Hilux come first and carry a "Specialist" tag; the other 4x4s we break follow.
// Arrows sit in the heading, dots under the row; on phones the next card peeks in and it swipes.
// Photos from Pexels (free licence): Ranger 16058147 · Hilux 19143577 · LandCruiser /assets/cta/desert.jpg
// · the others from /assets/makes. Styles: .sv-* in globals.css.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

type Slide = {
  brand: string;
  lead?: boolean;
  title: string;
  text: string;
  chips: string[];
  cta: string;
  img: string;
  alt: string;
  pos?: string;
};

const SLIDES: Slide[] = [
  {
    brand: "Ford",
    lead: true,
    title: "Ford Ranger parts",
    text: "Lights, bull bars, engines, gearboxes, diffs and body panels for your Ranger, checked and photographed.",
    chips: ["Lights", "Bull bars", "Engines", "Gearboxes"],
    cta: "Shop Ranger parts",
    img: "/assets/vehicles/ranger.jpg",
    alt: "Orange Ford Ranger Wildtrak",
  },
  {
    brand: "Toyota",
    lead: true,
    title: "Toyota Hilux parts",
    text: "Headlights, turbos, diffs, suspension and body parts for your Hilux, tested before they are listed.",
    chips: ["Lights", "Turbos", "Diffs", "Suspension"],
    cta: "Shop Hilux parts",
    img: "/assets/vehicles/hilux.jpg",
    alt: "Close-up of a Toyota Hilux headlight",
  },
  {
    brand: "Toyota",
    title: "LandCruiser & Prado",
    text: "Recycled parts for the LandCruiser 79 and 200 and the Prado: axles, suspension, lights and body.",
    chips: ["Axles", "Suspension", "Lights", "Body"],
    cta: "Shop LandCruiser parts",
    img: "/assets/cta/desert.jpg",
    alt: "White Toyota LandCruiser on desert sand",
    pos: "55% 50%",
  },
  {
    brand: "Nissan",
    title: "Patrol & Navara",
    text: "Recycled parts for the Patrol Y61 and Y62 and the Navara, checked before sale.",
    chips: ["Diffs", "Suspension", "Lights", "Body"],
    cta: "Shop Nissan parts",
    img: "/assets/makes/nissan.jpg",
    alt: "Nissan Patrol driving through mud",
  },
  {
    brand: "Mitsubishi",
    title: "Pajero & Triton",
    text: "Recycled parts for the Pajero, Pajero Sport and Triton, checked before sale.",
    chips: ["Gearboxes", "Transfer cases", "Lights", "Body"],
    cta: "Shop Mitsubishi parts",
    img: "/assets/makes/mitsubishi.jpg",
    alt: "Mitsubishi Pajero on a hilltop track",
  },
  {
    brand: "Isuzu",
    title: "D-Max & MU-X",
    text: "Recycled parts for the D-Max and MU-X, checked and photographed.",
    chips: ["Lights", "Engines", "Suspension", "Body"],
    cta: "Shop Isuzu parts",
    img: "/assets/makes/isuzu.jpg",
    alt: "Isuzu D-Max splashing through water",
  },
  {
    brand: "Land Rover",
    title: "Defender & Discovery",
    text: "Recycled parts for the Defender and Discovery, checked before sale.",
    chips: ["Axles", "Suspension", "Lights", "Body"],
    cta: "Shop Land Rover parts",
    img: "/assets/makes/landrover.jpg",
    alt: "Land Rover Defender in an autumn forest",
  },
];

export default function VehicleCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (!api) return undefined;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
      setPages(api.scrollSnapList().length);
      setPage(api.selectedScrollSnap());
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
    <section aria-labelledby="sv-title" className="sv">
      <div className="sv-top">
        <div>
          <span className="sv-eyebrow">Shop by vehicle</span>
          <h2 id="sv-title" className="sv-heading">
            Ford Ranger and Toyota Hilux specialists
          </h2>
          <p className="sv-sub">Ranger and Hilux first, plus recycled parts for the other 4x4s we break.</p>
        </div>
        <div className="sv-arrows">
          <button type="button" className="sv-arrow" aria-label="Previous vehicles" disabled={!canPrev} onClick={() => api?.scrollPrev()}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="sv-arrow is-next" aria-label="Next vehicles" disabled={!canNext} onClick={() => api?.scrollNext()}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="sv-clip">
        <Carousel opts={{ align: "start", slidesToScroll: "auto", containScroll: "trimSnaps" }} setApi={setApi}>
          <CarouselContent className="-ml-5" viewportClassName="overflow-visible">
            {SLIDES.map((c) => (
              <CarouselItem key={c.title} className="sv-slide basis-[88%] pl-5 min-[640px]:basis-1/2 min-[1100px]:basis-1/3">
                <Link href="/shop" className="sv-card" aria-label={c.cta}>
                  <img src={c.img} alt={c.alt} loading="lazy" decoding="async" style={c.pos ? { objectPosition: c.pos } : undefined} />
                  <span className="sv-tag">{c.lead ? `${c.brand} · Specialist` : c.brand}</span>
                  <h3 className="sv-title">{c.title}</h3>
                  <p className="sv-text">{c.text}</p>
                  <ul className="sv-chips">
                    {c.chips.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                  <span className="sv-cta">
                    {c.cta}
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {pages > 1 ? (
        <div className="sv-dots">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={i === page ? "sv-dot is-on" : "sv-dot"}
              aria-label={`Vehicles page ${i + 1} of ${pages}`}
              aria-current={i === page ? "true" : undefined}
              onClick={() => api?.scrollTo(i)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
