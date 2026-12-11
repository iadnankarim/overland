"use client";

// Site footer, shared by every page (it was copied into each view before). Brand + contact details,
// Shop and Help links, the stock-alert sign-up, and a bottom bar with legal links and "Back to top".
// Styles: .ft-* in globals.css. Bracketed values are placeholders for the real business details.
import Link from "next/link";
import { ArrowRight, ArrowUp, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

const SHOP_LINKS = [
  { label: "All parts", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Lights", href: "/categories/lights" },
  { label: "Request a part", href: "/request-part" },
];

const HELP_LINKS = [
  { label: "Fitting", href: "/fitting" },
  { label: "Delivery", href: "#" },
  { label: "Warranty & returns", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter({ marginTop = 112 }) {
  return (
    <footer className="ft" style={{ marginTop }}>
      <div className="ft-main">
        <div className="ft-brand">
          <img src="/assets/overland-logo.png" alt="OverLand 4x4" className="ft-logo" />
          <p className="ft-about">
            Recycled and quality used 4x4 parts, with Ford Ranger and Toyota Hilux specialists on site. Every part is
            checked before it’s sold.
          </p>
          <ul className="ft-contact">
            <li>
              <MapPin size={17} aria-hidden="true" />
              12 Sample Street, Rocklea QLD 4106
            </li>
            <li>
              <Phone size={17} aria-hidden="true" />
              <a href="tel:+61755504000">(07) 5550 4000</a>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              Mon–Sat, 8am – 5pm
            </li>
            <li>
              <MessageCircle size={17} aria-hidden="true" />
              <a href="#">Chat on WhatsApp</a>
            </li>
          </ul>
        </div>

        <nav className="ft-col" aria-label="Shop">
          <p className="ft-heading">Shop</p>
          <ul>
            {SHOP_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="ft-col" aria-label="Help">
          <p className="ft-heading">Help</p>
          <ul>
            {HELP_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <form className="ft-news" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="ft-news-email" className="ft-heading">
            Get new stock alerts
          </label>
          <p className="ft-news-text">Hear first when new 4x4s arrive at the yard.</p>
          <div className="ft-news-field">
            <input id="ft-news-email" type="email" placeholder="Your email" autoComplete="email" />
            <button type="submit">
              Join
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="ft-news-note">No spam. Unsubscribe any time.</p>
        </form>
      </div>

      <div className="ft-bottom">
        <span>© 2026 OverLand4x4. All rights reserved.</span>
        <nav className="ft-legal" aria-label="Legal">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Cookies</a>
        </nav>
        <button type="button" className="ft-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
