"use client";
// Cart items, delivery choice, order summary and suggestions. Cart state lives in CartView (passed as `v`).
// All prices, the delivery time and the discount are sample values.
import Link from "next/link";
import Swipe from "@/components/ui/swipe";
import { ArrowLeft, Check, Lock, Minus, Plus, ShieldCheck } from "lucide-react";

const ITEMS = [
  { name: "Headlight assembly, left side", meta: "Checked · Toyota Hilux 2016–2020 · 1 in stock", price: 180, img: "/assets/products/headlight.jpg" },
  { name: "Fog lights with bezels, pair", meta: "Checked · Toyota Hilux 2016–2020 · 1 in stock", price: 110, img: "/assets/categories/lights.jpg" },
  { name: "Front coil-over struts", meta: "Tested · Ford Ranger 2012–2022 · 2 in stock", price: 260, img: "/assets/products/struts.jpg" },
];

const EXTRAS = [
  { name: "Tail light, right side", price: 95, img: "/assets/products/taillight.jpg" },
  { name: "Radiator with fan shroud", price: 240, img: "/assets/products/radiator.jpg" },
  { name: "Side mirror, power fold", price: 160, img: "/assets/products/mirror.jpg" },
  { name: "Steel bull bar with lights", price: 690, img: "/assets/products/bullbar.jpg" },
];

const DELIVERY_FEE = 45;
const FITTING_FEE = 150;

const money = (n) => "$" + n.toLocaleString("en-AU");

export default function CartContent({ v }) {
  const subtotal = ITEMS.reduce((sum, item, k) => (v["in" + k] ? sum + item.price * Number(v["qty" + k]) : sum), 0);
  const delivering = v.dlPrice !== "Free";
  const discount = v.codeOn ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + (delivering ? DELIVERY_FEE : 0) + (v.fitOn ? FITTING_FEE : 0) - discount;

  return (
    <>
      <section className="ct-wrap" aria-label="Your items">
        {v.hasItems ? (
          <div className="ct-grid">
            <div className="ct-main">
              <section className="ac" aria-labelledby="ct-items">
                <header className="ac-head">
                  <div>
                    <h2 id="ct-items">Items</h2>
                  </div>
                  <span className="ct-fits">
                    <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                    Everything fits your saved vehicles
                  </span>
                </header>
                <ul className="ac-list">
                  {ITEMS.map((item, k) => {
                    if (!v["in" + k]) return null;
                    const qty = Number(v["qty" + k]);
                    return (
                      <li key={item.name} className="ct-item">
                        <Link href="/part-details" className="ct-photo" tabIndex={-1} aria-hidden="true">
                          <img src={item.img} alt="" />
                        </Link>
                        <div className="ct-info">
                          <h3>
                            <Link href="/part-details">{item.name}</Link>
                          </h3>
                          <span>{item.meta}</span>
                          <button type="button" className="ac-link is-quiet" onClick={v["rm" + k]}>
                            Remove
                          </button>
                        </div>
                        <div className="ct-qty" role="group" aria-label={"Quantity of " + item.name}>
                          <button type="button" aria-label="Decrease quantity" disabled={v["decOp" + k] !== "1"} onClick={v["dec" + k]}>
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span>{qty}</span>
                          <button type="button" aria-label="Increase quantity" disabled={v["incOp" + k] !== "1"} onClick={v["inc" + k]}>
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                        <div className="ct-price">
                          <strong>{money(item.price * qty)}</strong>
                          {qty > 1 ? <span>{money(item.price)} each</span> : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <footer className="ct-back">
                  <Link href="/shop" className="ac-link">
                    <ArrowLeft size={15} aria-hidden="true" />
                    Continue shopping
                  </Link>
                </footer>
              </section>

              <section className="ac" aria-labelledby="ct-delivery">
                <header className="ac-head">
                  <div>
                    <h2 id="ct-delivery">Delivery or pickup</h2>
                  </div>
                </header>
                <div className="ac-list">
                  <label className="ac-row ct-option">
                    <input type="radio" name="fulfil" checked={delivering} onChange={v.dl0} />
                    <span className="ac-main">
                      <strong>Nationwide delivery</strong>
                      <span>3–5 working days, tracked</span>
                    </span>
                    <b>{money(DELIVERY_FEE)}</b>
                  </label>
                  <label className="ac-row ct-option">
                    <input type="radio" name="fulfil" checked={!delivering} onChange={v.dl1} />
                    <span className="ac-main">
                      <strong>{"Click & collect"}</strong>
                      <span>From the yard, Rocklea</span>
                    </span>
                    <b>Free</b>
                  </label>
                  <div className="ac-row ct-fitting">
                    <div className="ac-main">
                      <strong>Add workshop fitting · {money(FITTING_FEE)}</strong>
                      <span>Fitted at our on-site workshop. Bring your vehicle to the yard once your order is ready.</span>
                    </div>
                    <button type="button" role="switch" aria-checked={v.fitOn} aria-label="Add workshop fitting" className="ac-switch" onClick={v.toggleFit}>
                      <i />
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <aside className="ac ct-summary" aria-labelledby="ct-summary">
              <h2 id="ct-summary">Order summary</h2>
              <dl>
                <div>
                  <dt>Subtotal ({v.itemCount})</dt>
                  <dd>{money(subtotal)}</dd>
                </div>
                <div>
                  <dt>{v.dlLabel}</dt>
                  <dd>{delivering ? money(DELIVERY_FEE) : "Free"}</dd>
                </div>
                {v.fitOn ? (
                  <div>
                    <dt>Workshop fitting</dt>
                    <dd>{money(FITTING_FEE)}</dd>
                  </div>
                ) : null}
                {v.codeOn ? (
                  <div className="is-saving">
                    <dt>Discount (OVERLAND10)</dt>
                    <dd>−{money(discount)}</dd>
                  </div>
                ) : null}
              </dl>
              <form className="ct-code" onSubmit={v.applyCode}>
                <input type="text" placeholder="Discount code" aria-label="Discount code" />
                <button type="submit" className="ac-btn">
                  {v.codeBtn}
                </button>
              </form>
              <p className="ct-total">
                <span>Total</span>
                <strong>{money(total)}</strong>
              </p>
              <Link href="/login" className="ac-btn is-primary ct-checkout">
                <Lock size={16} aria-hidden="true" />
                Checkout
              </Link>
              <p className="ct-phone">
                Prefer to order by phone? <a href="tel:+61755504000">(07) 5550 4000</a>
              </p>
              <ul className="ct-notes">
                <li>
                  <ShieldCheck size={16} aria-hidden="true" />
                  Warranty on every part
                </li>
                <li>
                  <Lock size={16} aria-hidden="true" />
                  Card, bank transfer or cash on collection
                </li>
              </ul>
            </aside>
          </div>
        ) : null}

        {v.isEmpty ? (
          <div className="or-card or-empty">
            <h3>Your cart is empty</h3>
            <p>Find parts that fit your Hilux or Ranger, or ask us to look for one.</p>
            <div className="ct-empty-actions">
              <button type="button" className="ac-btn" onClick={v.restore}>
                Undo remove
              </button>
              <Link href="/shop" className="ac-btn is-primary">
                Shop parts
              </Link>
            </div>
          </div>
        ) : null}
      </section>

      <section className="ct-wrap ct-extras" aria-labelledby="ct-extras">
        <h2 id="ct-extras">You might also need</h2>
        <Swipe as="ul" bleed width="80%" label="Part">
          {EXTRAS.map((part) => (
            <li key={part.name}>
              <Link href="/part-details">
                <img src={part.img} alt="" />
                <span>
                  <strong>{part.name}</strong>
                  <small>Hilux 2016–2020</small>
                  <b>{money(part.price)}</b>
                </span>
              </Link>
            </li>
          ))}
        </Swipe>
      </section>
    </>
  );
}
