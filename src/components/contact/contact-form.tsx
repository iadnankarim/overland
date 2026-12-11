"use client";

// Contact page message form (topic, details, photos, reply preference) with a side column for people who
// would rather call. Front-end only: submitting shows the confirmation but nothing is sent yet.
// Styles: .cf-* in globals.css.
import { useState } from "react";

const TOPICS = [
  {
    name: "Find a part",
    label: "Which part do you need?",
    hint: "e.g. Left headlight for a Ranger or Hilux, or a part number",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </>
    ),
  },
  {
    name: "Order & delivery",
    label: "Your order and question",
    hint: "e.g. Order OL-10482: when will it arrive?",
    icon: (
      <>
        <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </>
    ),
  },
  {
    name: "Fitting question",
    label: "Your fitting question",
    hint: "e.g. Can you fit a headlight on my Ranger at the yard?",
    icon: <path d="M15 4a5 5 0 0 0-4.6 7L3 18.4 5.6 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z" />,
  },
  {
    name: "Something else",
    label: "Your message",
    hint: "How can we help?",
    icon: <path d="M4 5h16v11H9l-5 4z" />,
  },
];

const REPLY = ["Phone call", "Email"];

function Icon({ children, size = 18 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export default function ContactForm() {
  const [topic, setTopic] = useState(0);
  const [reply, setReply] = useState(0);
  const [photos, setPhotos] = useState(0);
  const [sent, setSent] = useState(false);
  const t = TOPICS[topic];

  return (
    <section id="message" className="cf" aria-labelledby="cf-title">
      <div className="cf-card">
        {sent ? (
          <div className="cf-done" role="status">
            <span className="cf-done-icon">
              <Icon size={28}>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </Icon>
            </span>
            <h2>Message sent</h2>
            <p>{`Thanks! We’ll get back to you by ${REPLY[reply].toLowerCase()} during opening hours.`}</p>
            <button
              type="button"
              className="cf-again"
              onClick={() => {
                setSent(false);
                setPhotos(0);
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h2 id="cf-title" className="cf-title">
              Send us a message
            </h2>
            <p className="cf-sub">Tell us what you need. Photos help us find the right part faster.</p>

            <fieldset className="cf-set">
              <legend>What can we help with?</legend>
              <div className="cf-topics">
                {TOPICS.map((x, i) => (
                  <button key={x.name} type="button" className={i === topic ? "cf-topic is-on" : "cf-topic"} aria-pressed={i === topic} onClick={() => setTopic(i)}>
                    <span className="cf-topic-icon">
                      <Icon>{x.icon}</Icon>
                    </span>
                    {x.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="cf-grid">
              <label className="cf-field">
                <span>
                  Your name <b aria-hidden="true">*</b>
                </span>
                <input type="text" autoComplete="name" placeholder="Full name" required />
              </label>
              <label className="cf-field">
                <span>
                  Phone <b aria-hidden="true">*</b>
                </span>
                <input type="tel" autoComplete="tel" placeholder="Your phone number" required />
              </label>
              <label className="cf-field">
                <span>
                  Email <em>(optional)</em>
                </span>
                <input type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <label className="cf-field">
                <span>Vehicle</span>
                <input type="text" placeholder="e.g. 2019 Ford Ranger XLT" />
              </label>
              <label className="cf-field is-wide">
                <span>
                  {t.label} <b aria-hidden="true">*</b>
                </span>
                <textarea rows={5} placeholder={t.hint} required />
              </label>
            </div>

            <label className="cf-drop">
              <span className="cf-drop-icon">
                <Icon>
                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                </Icon>
              </span>
              <span>
                <strong>{photos ? `${photos} photo${photos > 1 ? "s" : ""} selected` : "Add photos"}</strong>
                <small>Part, part number or vehicle · JPG or PNG</small>
              </span>
              <input type="file" accept="image/*" multiple onChange={(e) => setPhotos(e.target.files?.length ?? 0)} />
            </label>

            <div className="cf-foot">
              <fieldset className="cf-set cf-reply">
                <legend>How should we reply?</legend>
                <div>
                  {REPLY.map((r, i) => (
                    <button key={r} type="button" className={i === reply ? "is-on" : undefined} aria-pressed={i === reply} onClick={() => setReply(i)}>
                      {r}
                    </button>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="cf-send">
                Send message
                <Icon>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </Icon>
              </button>
            </div>
          </form>
        )}
      </div>

      <aside className="cf-side">
        <div className="cf-talk">
          <h3>Prefer to talk?</h3>
          <p>Our team at the yard knows 4x4 parts. Give us a call.</p>
          <a href="tel:+61755504000" className="cf-phone">
            <Icon size={20}>
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </Icon>
            (07) 5550 4000
          </a>
          <dl>
            <div>
              <dt>Mon – Sat</dt>
              <dd>8:00 am – 5:00 pm</dd>
            </div>
            <div>
              <dt>Sunday</dt>
              <dd>Closed</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:sales@overland4x4.example">sales@overland4x4.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="cf-tips">
          <h3>Help us answer faster</h3>
          <ul>
            <li>Year, make and model of your 4x4</li>
            <li>Part number, if you have it</li>
            <li>A clear photo of the old part</li>
            <li>VIN for an exact fit check</li>
          </ul>
        </div>
      </aside>
    </section>
  );
}
