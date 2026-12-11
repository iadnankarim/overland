"use client";

// Categories page "Makes & models": the same carousel as the home "Just arrived" row (shadcn Carousel,
// 4 cards on desktop, round prev/next buttons in the heading). Styles: .mk-* in globals.css.
// Makes without a logo in make-logo-paths show their initials. Photos (public/assets/makes) are from
// Pexels: toyota 19955398 · nissan 5913424 · mitsubishi 18207328 · isuzu 8438569 · ford 17147177 ·
// landrover 10108437.
import Link from "next/link";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { MAKE_LOGO_PATHS } from "@/components/home/make-logo-paths";

type Make = { name: string; slug: string; mark?: string; models: string[] };

const MAKES: Make[] = [
  { name: "Ford", slug: "ford", models: ["Ranger", "Everest"] },
  { name: "Toyota", slug: "toyota", models: ["Hilux", "LandCruiser 200", "LandCruiser 79", "Prado", "Fortuner"] },
  { name: "Nissan", slug: "nissan", models: ["Patrol Y61", "Patrol Y62", "Navara"] },
  { name: "Mitsubishi", slug: "mitsubishi", models: ["Pajero", "Triton", "Pajero Sport"] },
  { name: "Isuzu", slug: "isuzu", mark: "IZ", models: ["D-Max", "MU-X"] },
  { name: "Land Rover", slug: "landrover", mark: "LR", models: ["Defender", "Discovery"] },
];

export default function MakesCarousel() {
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
    <section className="mk" aria-labelledby="mk-title">
      <div className="mk-head">
        <div>
          <span className="mk-eyebrow">Shop by vehicle</span>
          <h2 id="mk-title" className="mk-title">
            Makes &amp; models
          </h2>
          <p className="mk-sub">Choose your 4x4 to see the parts that fit it.</p>
        </div>
        <div className="mk-controls">
          <Link href="/shop" className="mk-all">
            All makes
          </Link>
          <button type="button" className="mk-nav" aria-label="Previous makes" disabled={!canPrev} onClick={() => api?.scrollPrev()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="mk-nav is-next" aria-label="Next makes" disabled={!canNext} onClick={() => api?.scrollNext()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <Carousel opts={{ align: "start", slidesToScroll: "auto", containScroll: "trimSnaps" }} setApi={setApi}>
        <CarouselContent className="-ml-5">
          {MAKES.map((make) => (
            <CarouselItem key={make.name} className="basis-[84%] pl-5 min-[560px]:basis-1/2 min-[900px]:basis-1/3 min-[1100px]:basis-1/4">
              <article className="mk-card">
                <Link href="/shop" className="mk-media" tabIndex={-1} aria-hidden="true">
                  <img src={`/assets/makes/${make.slug}.jpg`} alt="" loading="lazy" decoding="async" draggable={false} />
                </Link>
                <div className="mk-body">
                  <span className="mk-logo" aria-hidden="true">
                    {MAKE_LOGO_PATHS[make.slug] ? (
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d={MAKE_LOGO_PATHS[make.slug]} />
                      </svg>
                    ) : (
                      make.mark
                    )}
                  </span>
                  <div className="mk-brand">
                    <div className="mk-brand-text">
                      <h3>{make.name}</h3>
                      <span>{`${make.models.length} models`}</span>
                    </div>
                    <Link href="/shop" className="mk-open" aria-label={`All ${make.name} parts`}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </Link>
                  </div>
                  <ul className="mk-models">
                    {make.models.map((model) => (
                      <li key={model}>
                        <Link href="/shop">{model}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
