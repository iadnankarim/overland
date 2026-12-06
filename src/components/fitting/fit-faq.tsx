"use client";

// Fitting page FAQ (shared Faq layout). The timing and the last answer are sample text for the owner to confirm.
import Faq from "@/components/layout/Faq";

const FAQS = [
  {
    q: "Do I need to book a fitting time?",
    a: "No. There are no appointments. Bring your vehicle to the yard during opening hours and we’ll fit your part.",
  },
  {
    q: "Can you come to my home or garage?",
    a: "No. We only fit parts at our on-site workshop at the yard.",
  },
  {
    q: "How long does fitting take?",
    a: "Most parts take 30–90 minutes. Bigger jobs can take longer, and we’ll tell you when you arrive.",
  },
  {
    q: "Can you fit a part I bought somewhere else?",
    a: "Please ask us first. Send the part details through the contact form and we’ll tell you if our workshop can fit it.",
  },
];

export default function FitFaq() {
  return (
    <Faq
      title="Fitting questions"
      sub="Quick answers before you drive to the yard."
      items={FAQS}
      buttonLabel="Contact the workshop"
      buttonHref="/contact"
    />
  );
}
