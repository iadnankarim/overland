"use client";

// "Just arrived" product row on the home page, built on the shadcn/ui Carousel (Embla): drag/swipe,
// keyboard arrows, snap points, and prev/next buttons in the heading that move one full page (4 cards on desktop) at a time.
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

type Product = { img: string; badge: string; desc: string; stock: number; price: string; title: string };

// Photos from Pexels (free licence), 800px wide: headlight 16352272 · wheels 244553 · engine 11455717 ·
// transfer 28721763 · struts 11532598 · bullbar 15279986 · radiator 34351909 · brakes 34277926.
const PRODUCTS: Product[] = [
  { img: "/assets/products/headlight.jpg", badge: "Checked", desc: "Fits Toyota Hilux 2016–2020. Lens clear, mounts intact, tested before sale.", stock: 1, price: "$180", title: "Headlight assembly, left side" },
  { img: "/assets/products/wheels.jpg", badge: "Set of 4", desc: "Fits LandCruiser 200 Series. Set of four with good tread, balanced and checked.", stock: 2, price: "$1,200", title: '18" alloy wheels with tyres' },
  { img: "/assets/products/engine.jpg", badge: "Tested", desc: "Fits Hilux, Prado and Fortuner. Compression tested, complete with turbo.", stock: 1, price: "$4,800", title: "2.8L diesel engine (1GD)" },
  { img: "/assets/products/transfer.jpg", badge: "Checked", desc: "Fits Mitsubishi Pajero NX. Shifts cleanly in all ranges, fluid changed.", stock: 1, price: "$1,350", title: "Transfer case, automatic" },
  { img: "/assets/products/struts.jpg", badge: "Pair", desc: "Fits LandCruiser 79 Series. Pair of front struts, springs and bushes checked.", stock: 3, price: "$520", title: "Front coil-over struts" },
  { img: "/assets/products/bullbar.jpg", badge: "Checked", desc: "Fits Toyota Hilux 2015–2020. Steel bar with driving lights and mounting brackets.", stock: 1, price: "$690", title: "Steel bull bar with lights" },
  { img: "/assets/products/radiator.jpg", badge: "Tested", desc: "Fits Toyota Hilux 2.8L diesel. Pressure tested, fan shroud included.", stock: 2, price: "$240", title: "Radiator with fan shroud" },
  { img: "/assets/products/brakes.jpg", badge: "Checked", desc: "Fits LandCruiser 79 Series. Discs within spec, caliper pistons move freely.", stock: 1, price: "$320", title: "Front brake disc and caliper" },
];

const roundBtn = {
  width: 52,
  height: 52,
  borderRadius: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;

export default function JustArrivedCarousel() {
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
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          marginBottom: 32,
        }}
      >
        <div>
          <span
            style={{ fontSize: 14, fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase", color: "#2b6cc4" }}
          >
            Fresh from the yard
          </span>
          <h2
            style={{
              margin: "8px 0 0",
              fontSize: "clamp(26px, 2.6vw, 36px)",
              fontWeight: 700,
              letterSpacing: "-1px",
              lineHeight: 1.1,
            }}
          >
            Just arrived
          </h2>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            aria-label="Previous products"
            disabled={!canPrev}
            onClick={() => api?.scrollPrev()}
            style={{
              ...roundBtn,
              border: "1px solid #c9ced6",
              background: "#ffffff",
              color: "#1b1f24",
              opacity: canPrev ? 1 : 0.45,
              cursor: canPrev ? "pointer" : "default",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next products"
            disabled={!canNext}
            onClick={() => api?.scrollNext()}
            style={{
              ...roundBtn,
              border: 0,
              background: "#1b1f24",
              color: "#ffffff",
              opacity: canNext ? 1 : 0.45,
              cursor: canNext ? "pointer" : "default",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <Carousel opts={{ align: "start", slidesToScroll: "auto", containScroll: "trimSnaps" }} setApi={setApi}>
      {/* The outer box clips the row at the page edge; the Embla viewport overflows so hover lift and
          shadows are not cut off. */}
      <div style={{ overflow: "hidden", margin: "0 -8px", padding: "8px 8px 32px" }}>
        <CarouselContent className="-ml-5" viewportClassName="overflow-visible">
          {PRODUCTS.map((p) => (
            <CarouselItem key={p.title} className="basis-full pl-5 min-[560px]:basis-1/2 min-[900px]:basis-1/3 min-[1100px]:basis-1/4">
              <article className="pc-card">
                <div className="pc-media">
                  <img src={p.img} alt="" loading="lazy" decoding="async" draggable={false} />
                  <span className="pc-badge">{p.badge}</span>
                  <button type="button" className="pc-heart" aria-label={`Save: ${p.title}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 20.5s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.8-7.5 10.2-7.5 10.2z" />
                    </svg>
                  </button>
                </div>
                <div className="pc-info">
                  <h3 className="pc-title">{p.title}</h3>
                  <p className="pc-desc">{p.desc}</p>
                </div>
                <div className="pc-foot">
                  <div className="pc-price">
                    <strong>{p.price}</strong>
                    <span className="pc-stock">In stock: {p.stock}</span>
                  </div>
                  <button type="button" className="pc-btn" aria-label={`Add to cart: ${p.title}`}>
                    Add to cart
                  </button>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>
      </Carousel>
    </>
  );
}
