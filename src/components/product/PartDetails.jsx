"use client";
// Part details page body: gallery, buy box, info tabs, reviews and related parts. Gallery, tab, cart,
// save and fitting state live in PartDetailsView (passed as `v`).
// Price, stock, delivery time and photos are sample values. Reviews stay empty until there are real
// ones: add them to REVIEWS as { name, city, date, stars, title, text }.
import Link from "next/link";
import Swipe from "@/components/ui/swipe";
import { Check, ChevronLeft, ChevronRight, Heart, ShoppingCart, Star, X } from "lucide-react";

const PHOTOS = [
  "/assets/products/headlight.jpg",
  "/assets/lights/headlight-led.jpg",
  "/assets/lights/headlight-right.jpg",
  "/assets/lights/fog-pair.jpg",
  "/assets/cta/yard.jpg",
];
const TABS = ["Description", "Specifications", "Fitment", "Delivery & warranty"];
const FACTS = [
  ["Side", "Left (driver view)"],
  ["Condition", "Recycled, checked and tested"],
  ["Brand", "Genuine Toyota"],
  ["Warranty", "Included"],
  ["Ships in", "3–5 working days"],
];
const SPECS = [
  ["Stock number", "OL-4821"],
  ["Side", "Left"],
  ["Brand", "Genuine Toyota"],
  ["Condition", "Recycled · Checked"],
  ["Taken from", "2018 Hilux SR5"],
  ["Model code", "Hilux N80"],
];
const INCLUDED = ["Headlight housing and lens", "Bulbs fitted", "Wiring plug and adjusters"];
const FITS = ["Toyota Hilux SR 2016–2020", "Toyota Hilux SR5 2016–2020", "Toyota Hilux Workmate 2016–2020"];
const MORE = [
  { title: "Tail light, right side", price: "$95", stock: 2, img: "/assets/products/taillight.jpg" },
  { title: "Side mirror, power fold", price: "$140", stock: 1, img: "/assets/products/mirror.jpg" },
  { title: "Radiator with fan shroud", price: "$240", stock: 2, img: "/assets/products/radiator.jpg" },
  { title: "Steel bull bar with lights", price: "$690", stock: 1, img: "/assets/products/bullbar.jpg" },
];
const REVIEWS = [];

export default function PartDetails({ v }) {
  const fitting = v.swBg === "#2b6cc4";
  const saved = v.heartF !== "none";

  return (
    <>
      <div className="pd-wrap">
        <nav className="pd-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/shop">Shop parts</Link>
          <span>/</span>
          <Link href="/categories/lights">Lights</Link>
          <span>/</span>
          <b>Headlight, left</b>
        </nav>

        <div className="pd-grid">
          <section className="pd-gallery" aria-label="Photos">
            <div className="pd-stage">
              {PHOTOS.map((src, k) => (
                <img key={src} src={src} alt={`Headlight, photo ${k + 1}`} style={{ opacity: v["g" + k] }} />
              ))}
              <button type="button" className="pd-arrow is-prev" aria-label="Previous photo" onClick={v.prevImg}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="pd-arrow is-next" aria-label="Next photo" onClick={v.nextImg}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <span className="pd-count">{Number(v.num)} / {PHOTOS.length}</span>
              <span className="pd-sample">Sample photo</span>
            </div>
            <div className="pd-thumbs">
              {PHOTOS.map((src, k) => (
                <button key={src} type="button" aria-label={`Show photo ${k + 1}`} aria-pressed={v["g" + k] === 1} onClick={v["i" + k]}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </section>

          <section className="ac pd-buy" aria-labelledby="pd-title">
            <p className="pd-meta">
              <span className="pd-stock">In stock: 1</span>
              <span>Stock no. OL-4821</span>
            </p>
            <h1 id="pd-title">Headlight assembly, left side</h1>
            <p className="pd-vehicle">Toyota Hilux N80 · 2016–2020</p>
            <p className="pd-price">$180</p>

            <div className="pd-fits">
              <Check size={18} strokeWidth={2.5} aria-hidden="true" />
              <span>
                <strong>Fits your 2018 Toyota Hilux SR5</strong>
                <small>Matched by make, model and year</small>
              </span>
              <a href="#info" className="ac-link" onClick={v.goFitTab}>
                See fitment
              </a>
            </div>

            <p className="pd-summary">Clear lens, all mounting tabs intact and tested working. Small scuff on the top edge.</p>

            <div className="pd-fitting">
              <button type="button" role="switch" aria-checked={fitting} aria-label="Add workshop fitting" className="ac-switch" onClick={v.toggleFit}>
                <i />
              </button>
              <span>
                <strong>Add workshop fitting</strong>
                <small>Fitted at our on-site workshop. Bring your vehicle to the yard.</small>
              </span>
              <b>+$150</b>
            </div>

            <div className="pd-actions">
              <button type="button" className={v.added ? "ac-btn is-primary pd-add is-added" : "ac-btn is-primary pd-add"} onClick={v.add}>
                {v.added ? <Check size={18} aria-hidden="true" /> : <ShoppingCart size={18} aria-hidden="true" />}
                {v.addLabel}
              </button>
              <button type="button" className="ac-btn pd-save" aria-label="Save this part" aria-pressed={saved} onClick={v.toggleSave}>
                <Heart size={19} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
              </button>
            </div>
            <p className="pd-help">
              {v.added ? (
                <Link href="/cart" className="ac-link">
                  View cart →
                </Link>
              ) : (
                <>
                  Questions? Call <a href="tel:+61755504000">(07) 5550 4000</a>
                </>
              )}
            </p>

            <dl className="pd-facts">
              {FACTS.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section id="info" className="ac pd-info" aria-label="Part information">
          <div className="or-tabs pd-tabs" role="group" aria-label="Information">
            {TABS.map((tab, k) => (
              <button key={tab} type="button" className="or-tab" aria-pressed={v["tab" + k]} onClick={v["t" + k]}>
                {tab}
              </button>
            ))}
          </div>
          <div className="pd-panel">
            {v.tab0 ? (
              <div className="pd-about">
                <div>
                  <p>
                    Recycled genuine left-hand headlight assembly removed from a 2018 Toyota Hilux SR5 in our yard. The lens is clear
                    with no cracks or fogging, and every mounting tab is intact.
                  </p>
                  <p>
                    We bench-tested low beam, high beam and the indicator before listing it. It plugs straight into the
                    factory loom, with no cutting or adapters.
                  </p>
                </div>
                <div>
                  <h3>What’s included</h3>
                  <ul className="pd-list">
                    {INCLUDED.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                    <li className="is-no">
                      <X size={15} aria-hidden="true" />
                      Mounting bolts not included
                    </li>
                  </ul>
                </div>
              </div>
            ) : null}
            {v.tab1 ? (
              <dl className="pd-specs">
                {SPECS.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {v.tab2 ? (
              <>
                <ul className="pd-list">
                  {FITS.map((car) => (
                    <li key={car}>
                      <Check size={15} aria-hidden="true" />
                      {car}
                    </li>
                  ))}
                  <li className="is-no">
                    <X size={15} aria-hidden="true" />
                    Not for the 2020+ facelift
                  </li>
                </ul>
                <p>
                  Not sure? Send us your VIN or a photo of your old part through the{" "}
                  <Link href="/contact">contact form</Link> and we’ll confirm.
                </p>
              </>
            ) : null}
            {v.tab3 ? (
              <div className="pd-columns">
                <div>
                  <h3>Delivery</h3>
                  <p>Packed and shipped nationwide in 3–5 working days. Tracking sent by SMS.</p>
                </div>
                <div>
                  <h3>{"Click & collect"}</h3>
                  <p>Pick it up from the yard, Mon–Sat 8am – 5pm. We’ll message you when it’s ready.</p>
                </div>
                <div>
                  <h3>{"Warranty & returns"}</h3>
                  <p>Warranty is included. If it doesn’t fit your vehicle, contact us about a return.</p>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <section id="reviews" className="ac" aria-labelledby="pd-reviews">
          <header className="ac-head">
            <div>
              <h2 id="pd-reviews">Customer reviews</h2>
            </div>
            <button type="button" className="ac-btn">
              Write a review
            </button>
          </header>
          {REVIEWS.length ? (
            <ul className="ac-list">
              {REVIEWS.map((review) => (
                <li key={review.name + review.date} className="pd-review">
                  <span className="pd-stars" aria-label={`${review.stars} out of 5`}>
                    {Array.from({ length: review.stars }, (_, k) => (
                      <Star key={k} size={15} fill="currentColor" aria-hidden="true" />
                    ))}
                  </span>
                  <strong>{review.title}</strong>
                  <p>{review.text}</p>
                  <small>
                    {review.name} · {review.city} · {review.date}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pd-noreviews">No reviews yet. Bought from us? Tell other owners how it went.</p>
          )}
        </section>

        <section className="pd-more" aria-labelledby="pd-more">
          <h2 id="pd-more">More from this 2018 Hilux</h2>
          <Swipe className="lt-grid" bleed width="72%" label="Part">
            {MORE.map((part) => (
              <article key={part.title} className="pc-card sp-card">
                <Link href="/part-details" className="pc-media" tabIndex={-1} aria-hidden="true">
                  <img src={part.img} alt="" loading="lazy" decoding="async" />
                </Link>
                <div className="pbody">
                  <div className="pc-info">
                    <span className="sp-fits">Hilux 2016–2020</span>
                    <h3 className="pc-title">
                      <Link href="/part-details">{part.title}</Link>
                    </h3>
                  </div>
                  <div className="pc-foot">
                    <div className="pc-price">
                      <strong>{part.price}</strong>
                      <span className="pc-stock">In stock: {part.stock}</span>
                    </div>
                    <Link href="/part-details" className="pc-btn lt-request" aria-label={`View: ${part.title}`}>
                      View
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </Swipe>
        </section>
      </div>
    </>
  );
}
