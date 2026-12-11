"use client";

// Sticky site header + full-screen mobile menu, mounted once in app/layout.tsx.
//
// - Every page still has its big transparent header inside the hero. After the visitor scrolls past it,
//   this compact bar slides in from the top and stays. On phones it tucks away while scrolling down and
//   comes back on scroll up.
// - The hamburger buttons in the page headers (any `.menu-btn`) open the full-screen menu too, so the
//   phone menu works from the top of every page without touching each page's markup.
// Styles: .sh-* (bar) and .sm-* (menu) in globals.css.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, MessageCircle, PackageSearch, Phone, ShoppingCart, User, X } from "lucide-react";
import HeaderSearch from "@/components/layout/HeaderSearch";

const NAV = [
  { label: "Home", href: "/", on: (p) => p === "/" },
  { label: "Shop parts", href: "/shop", on: (p) => p.startsWith("/shop") || p.startsWith("/part-details") },
  { label: "Categories", href: "/categories", on: (p) => p.startsWith("/categories") },
  { label: "Fitting", href: "/fitting", on: (p) => p.startsWith("/fitting") },
  { label: "Contact", href: "/contact", on: (p) => p.startsWith("/contact") },
];
// Quick links that only the phone menu shows, as tiles under the main links.
const MORE = [
  { label: "Request a part", href: "/request-part", Icon: PackageSearch, on: (p) => p.startsWith("/request-part") },
  { label: "My account", href: "/profile", Icon: User, on: (p) => p.startsWith("/profile") || p.startsWith("/orders") },
  { label: "Cart", href: "/cart", Icon: ShoppingCart, on: (p) => p.startsWith("/cart") },
];

// Pages with their own full-height layout and no site header.
const NO_HEADER = ["/login", "/register"];
// Scroll distance (px) after which the compact bar appears.
const SHOW_AFTER = 140;

export default function StickyHeader() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [menu, setMenu] = useState(false);
  const last = useRef(0);
  const closeBtn = useRef(null);

  useEffect(() => {
    last.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SHOW_AFTER);
      if (y > last.current + 6 && y > SHOW_AFTER) setAway(true);
      else if (y < last.current - 6) setAway(false);
      if (Math.abs(y - last.current) > 6) last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Any hamburger button on the page opens the menu.
  useEffect(() => {
    const onClick = (e) => {
      if (e.target instanceof Element && e.target.closest(".menu-btn")) setMenu(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Close on navigation.
  useEffect(() => setMenu(false), [pathname]);

  // While the menu is open: lock page scroll, close on Escape, focus the close button.
  useEffect(() => {
    if (!menu) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  if (NO_HEADER.includes(pathname)) return null;

  const close = () => setMenu(false);

  return (
    <>
      <header className={`sh${scrolled ? " is-on" : ""}${away ? " is-away" : ""}`}>
        <div className="sh-bar">
          <Link href="/" className="sh-logo" aria-label="OverLand 4x4 home">
            <img src="/assets/overland-logo.png" alt="OverLand 4x4" />
          </Link>
          <nav className="sh-nav" aria-label="Main">
            {NAV.map((item) => {
              const active = item.on(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`sh-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="sh-actions">
            <HeaderSearch />
            <Link href="/profile" aria-label="My account" className="glass glass-btn sh-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
            </Link>
            <Link href="/cart" aria-label="Cart" className="glass glass-btn sh-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
                <path d="M2 3h3l2.5 12h12L22 7H6.2" />
              </svg>
            </Link>
            <button type="button" className="menu-btn glass glass-btn sh-btn" aria-label="Open menu" aria-expanded={menu}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menu ? (
        <div className="sm" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sm-top">
            <Link href="/" className="sm-logo" aria-label="OverLand 4x4 home" onClick={close}>
              <img src="/assets/overland-logo.png" alt="OverLand 4x4" />
            </Link>
            <button ref={closeBtn} type="button" className="glass glass-btn sm-close" aria-label="Close menu" onClick={close}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav className="sm-links" aria-label="Menu">
            {NAV.map((item, i) => {
              const active = item.on(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`sm-link${active ? " is-active" : ""}`}
                  style={{ "--i": i }}
                  aria-current={active ? "page" : undefined}
                  onClick={close}
                >
                  <span>{item.label}</span>
                  {active ? <i className="sm-dot" aria-hidden="true" /> : <ChevronRight size={20} aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
          <div className="sm-quick">
            {MORE.map(({ label, href, Icon, on }) => (
              <Link
                key={label}
                href={href}
                className={`sm-tile${on(pathname) ? " is-active" : ""}`}
                aria-current={on(pathname) ? "page" : undefined}
                onClick={close}
              >
                <Icon size={22} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="sm-actions">
            <a href="tel:+61755504000" className="sm-btn sm-btn-light">
              <Phone size={18} aria-hidden="true" />
              Call (07) 5550 4000
            </a>
            <Link href="/contact" className="sm-btn sm-btn-glass" onClick={close}>
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp a photo
            </Link>
          </div>
          <p className="sm-note">Recycled and quality used 4x4 parts. Ford Ranger and Toyota Hilux specialists.</p>
        </div>
      ) : null}
    </>
  );
}
