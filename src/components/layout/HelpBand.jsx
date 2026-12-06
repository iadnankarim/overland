"use client";

// "Can't find your part?" CTA band (home and shop pages): photo background with a dark gradient,
// text, check points and one button to the contact form. Styles: .help-* in globals.css.
import Link from "next/link";

export default function HelpBand({ image, imagePosition }) {
  return (
    <section className="help" aria-labelledby="help-title">
      <div className="help-band">
        <img
          className="help-bg"
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
        <div className="help-text">
          <span className="help-eyebrow">
            <i aria-hidden="true" />
            Still looking?
          </span>
          <h2 id="help-title" className="help-title">
            Can’t find your part?
          </h2>
          <p className="help-lede">
            Most of our stock is still on the vehicles. Send us a photo or the part name and we’ll check the yard for
            you.
          </p>
          <ul className="help-points">
            <li>Real photos before you pay</li>
            <li>Checked to fit your vehicle</li>
            <li>No obligation to buy</li>
          </ul>
          <Link href="/contact" className="help-form-btn">
            Fill in the contact form
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
