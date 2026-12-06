"use client";
// Order history for the My orders page. Filtering and open/closed state live in OrdersView (passed as `v`).
// The orders below are sample data.
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";

const DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=-27.5449,153.0087";
const TABS = ["All orders", "In progress", "Delivered", "Cancelled"];

const ORDERS = [
  {
    id: "OL-10482",
    placed: "3 December 2026",
    total: "$810",
    method: "Nationwide delivery",
    tone: "transit",
    status: "Arriving Thursday, 10 December",
    note: "In transit",
    action: { label: "Track order", href: "#" },
    items: [
      { name: "Headlight assembly, left side", price: "$180", img: "/assets/products/headlight.jpg" },
      { name: "Fog lights with bezels, pair", price: "$110", img: "/assets/categories/lights.jpg" },
      { name: "Front coil-over struts × 2", price: "$520", img: "/assets/products/struts.jpg" },
    ],
    steps: [
      { label: "Ordered", date: "3 Dec", done: true },
      { label: "Packed", date: "4 Dec", done: true },
      { label: "Shipped", date: "5 Dec", done: true },
      { label: "Out for delivery", done: false },
      { label: "Delivered", done: false },
    ],
  },
  {
    id: "OL-10377",
    placed: "28 November 2026",
    total: "$240",
    method: "Click & collect",
    tone: "ready",
    status: "Ready to collect",
    note: "Waiting at the yard since 1 December",
    action: { label: "Get directions", href: DIRECTIONS_URL, external: true },
    items: [{ name: "Radiator with fan shroud", price: "$240", img: "/assets/products/radiator.jpg" }],
    message: "Collect from 12 Sample Street, Rocklea, Mon–Sat 8am – 5pm. Bring your order number, OL-10377.",
  },
  {
    id: "OL-10215",
    placed: "2 November 2026",
    total: "$1,890",
    method: "Nationwide delivery",
    tone: "done",
    status: "Delivered 9 November",
    action: { label: "Buy again", href: "/shop" },
    items: [
      { name: '17" alloy wheels with tyres', price: "$1,200", img: "/assets/products/wheels.jpg" },
      { name: "Steel bull bar with lights", price: "$690", img: "/assets/products/bullbar.jpg" },
    ],
    steps: [
      { label: "Ordered", date: "2 Nov", done: true },
      { label: "Packed", date: "3 Nov", done: true },
      { label: "Shipped", date: "4 Nov", done: true },
      { label: "Out for delivery", date: "9 Nov", done: true },
      { label: "Delivered", date: "9 Nov", done: true },
    ],
  },
  {
    id: "OL-10102",
    placed: "14 October 2026",
    total: "$95",
    method: "Nationwide delivery",
    tone: "cancelled",
    status: "Cancelled 15 October",
    note: "Refunded",
    action: { label: "Buy again", href: "/shop" },
    items: [{ name: "Tail light, right side", price: "$95", img: "/assets/products/taillight.jpg" }],
    message: "This order was cancelled and refunded to your original payment method.",
  },
];

function OrderAction({ action }) {
  const primary = "ac-btn is-primary";
  if (action.external) {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={primary}>
        {action.label}
      </a>
    );
  }
  return (
    <Link href={action.href} className={primary}>
      {action.label}
    </Link>
  );
}

export default function OrderList({ v }) {
  return (
    <div className="or-col">
      <div className="or-bar">
        <div className="or-tabs" role="group" aria-label="Filter orders">
          {TABS.map((tab, k) => {
            // renderVals marks the selected filter with a dark background.
            const on = v["ofb" + k] !== "transparent";
            return (
              <button key={tab} type="button" aria-pressed={on} className="or-tab" onClick={v["of" + k]}>
                {tab} <span>{v["ofcount" + k]}</span>
              </button>
            );
          })}
        </div>
        <label className="or-search">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder="Order number or part" aria-label="Search orders" />
        </label>
      </div>

      {ORDERS.map((order, k) => {
        if (!v["os" + k]) return null;
        const open = v["oo" + k];
        return (
          <article key={order.id} className="or-card" aria-label={"Order " + order.id}>
            <header className="or-top">
              <dl>
                <div>
                  <dt>Order placed</dt>
                  <dd>{order.placed}</dd>
                </div>
                <div>
                  <dt>Total</dt>
                  <dd>{order.total}</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>{order.method}</dd>
                </div>
              </dl>
              <div className="or-number">
                <span>Order #{order.id}</span>
                <a href="#" className="ac-link">
                  Invoice
                </a>
              </div>
            </header>

            <div className="or-status">
              <div>
                <h3 data-tone={order.tone}>{order.status}</h3>
                {order.note ? <p>{order.note}</p> : null}
              </div>
              <OrderAction action={order.action} />
            </div>

            <ul className="or-items">
              {order.items.map((item) => (
                <li key={item.name}>
                  <img src={item.img} alt="" />
                  <Link href="/part-details">{item.name}</Link>
                  <strong>{item.price}</strong>
                </li>
              ))}
            </ul>

            {open ? (
              <div className="or-detail">
                {order.steps ? (
                  <ol className="or-steps">
                    {order.steps.map((step) => (
                      <li key={step.label} className={step.done ? "is-done" : undefined}>
                        <span>{step.label}</span>
                        <small>{step.date ?? "Pending"}</small>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p>{order.message}</p>
                )}
              </div>
            ) : null}

            <footer className="or-foot">
              <button type="button" className="ac-link or-toggle" aria-expanded={open} onClick={v["ox" + k]}>
                {v["oxl" + k]}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <Link href="/contact" className="ac-link is-help">
                Help with this order
              </Link>
            </footer>
          </article>
        );
      })}

      {v.oEmpty ? (
        <div className="or-card or-empty">
          <h3>No orders here</h3>
          <p>Orders with this status will show up here.</p>
          <Link href="/shop" className="ac-btn is-primary">
            Shop parts
          </Link>
        </div>
      ) : null}
    </div>
  );
}
