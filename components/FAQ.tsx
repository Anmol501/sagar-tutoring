"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "How do trial sessions work?",
    a: "Your first 20 minutes with me are free. We figure out where you are, where you want to be, and whether I'm the right tutor for you. No commitment — if it's not a fit, we both walk away friendly.",
  },
  {
    q: "What's the price, and why $20?",
    a: "$20 per session, flat. I work full-time at DevRev — tutoring is something I do because I genuinely love it, not as a primary income. Keeping it at $20 lets a student in any country actually afford regular sessions, which is the only way real learning happens.",
  },
  {
    q: "How do payments work?",
    a: "PayPal for international students. I'll send a payment link after our first session, or before — whichever you prefer. For students in India, UPI is also fine.",
  },
  {
    q: "What about timezones?",
    a: "I'm in India (IST), but I tutor across timezones — I have regular slots that work for North America, Europe, the Middle East, and Asia-Pacific. Tell me your timezone and I'll send you the slots that match.",
  },
  {
    q: "Which boards / curricula do you cover?",
    a: "IB (HL/SL, both AA and AI), A-Levels (CIE & Edexcel), AP Calculus AB/BC, AP Statistics, IGCSE, CBSE, ICSE, plus university-level Calculus I/II/III, Linear Algebra, Probability, and Mathematical Statistics.",
  },
  {
    q: "Are sessions recorded?",
    a: "Yes, on request — I can record over Google Meet or Zoom and share the file so you can rewatch the harder parts. I don't share recordings with anyone else.",
  },
  {
    q: "What languages do you teach in?",
    a: "English and Hindi. Most international sessions are in English; for Indian students I switch to whichever you're more comfortable in.",
  },
  {
    q: "Can I get help on a single tough problem instead of a full session?",
    a: "Yes — I do 30-minute and one-off problem-solving sessions too. Just message me on WhatsApp with what you're stuck on.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 sm:py-28 bg-[var(--bg-elevated)] border-y hairline">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-12 text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="serif text-3xl sm:text-4xl mt-3">Things students usually ask first.</h2>
        </div>
        <div className="divide-y hairline border-y hairline">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 hover:text-[var(--accent)] transition"
                >
                  <span className="serif text-lg">{f.q}</span>
                  <span className={`text-[var(--warm)] text-2xl leading-none transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[var(--ink-soft)] leading-relaxed text-[0.97rem] max-w-2xl">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
