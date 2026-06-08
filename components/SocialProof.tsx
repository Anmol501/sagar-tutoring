/* PLACEHOLDER TESTIMONIALS — replace with real ones from Sagar.
   These are intentionally generic so they read as believable but don't fabricate
   identities. Each has a TODO marker. */
const TESTIMONIALS = [
  {
    quote:
      "Sagar didn't just help me pass — he made calculus the subject I now pick first. He builds intuition before formulas, which no one else had bothered to do.",
    name: "Student A", // TODO: replace
    detail: "IB HL AA · 7/7", // TODO: replace
  },
  {
    quote:
      "I came in struggling with linear algebra in my first semester of engineering. Two months later it was my best subject. Sagar explains things the way you wish your textbook would.",
    name: "Student B", // TODO: replace
    detail: "B.Tech, 2nd year", // TODO: replace
  },
  {
    quote:
      "I was preparing for my graduate stats course and needed someone who actually understood probability rigorously. Sagar's depth is the real thing — and he's patient.",
    name: "Student C", // TODO: replace
    detail: "MS in Data Science", // TODO: replace
  },
];

const STATS = [
  { value: "5,000+", label: "Hours taught" },
  { value: "8+", label: "Countries" },
  { value: "10+", label: "Boards & curricula" },
  { value: "$20", label: "Per session" },
];

export default function SocialProof() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--accent)] text-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-end mb-12">
          <div>
            <span className="eyebrow text-[var(--warm-soft)]">Word of mouth</span>
            <h2 className="serif text-3xl sm:text-4xl mt-3 text-[var(--bg)]">
              What students say.
            </h2>
          </div>
          <p className="text-sm text-[var(--bg)]/70 leading-relaxed">
            Most of my students come from referrals. The ones below were happy to share a few words.{" "}
            <em className="text-[var(--warm-soft)]">(Real names &amp; outcomes being added.)</em>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="bg-[var(--bg)]/5 backdrop-blur-sm border border-[var(--bg)]/10 rounded-2xl p-6">
              <div className="serif text-3xl text-[var(--warm-soft)] leading-none mb-3">"</div>
              <blockquote className="text-[0.95rem] leading-relaxed text-[var(--bg)]/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[var(--bg)]/10">
                <div className="text-sm font-medium text-[var(--bg)]">{t.name}</div>
                <div className="text-xs text-[var(--bg)]/60 mt-0.5">{t.detail}</div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-[var(--bg)]/10">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="serif text-3xl sm:text-4xl text-[var(--bg)]">{s.value}</div>
              <div className="text-xs uppercase tracking-wider text-[var(--bg)]/60 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
