const TIMELINE = [
  {
    year: "2016 – 2020",
    place: "VSSUT, Burla",
    detail: "B.Tech, Mechanical Engineering. Started tutoring during this period — turned out to be the part of the day I couldn't wait for.",
  },
  {
    year: "2020 – 2022",
    place: "University of Hyderabad",
    detail: "M.Sc. Mathematics. Real analysis, abstract algebra, topology. The years where math stopped being techniques and started being structure.",
  },
  {
    year: "2022 – 2024",
    place: "Indian Statistical Institute, Bangalore",
    detail: "M.S. in Quantitative Economics / Applied Statistics & Data Science. AIR 8 in the entrance — one of the top intakes in the country.",
  },
  {
    year: "2024 – present",
    place: "DevRev",
    detail: "Financial Analyst by day. Tutor by evening. Across both, the work is the same: turning messy ideas into something a person can actually use.",
  },
];

const ACHIEVEMENTS = [
  { label: "AIR 8", sub: "ISI Bangalore Entrance" },
  { label: "RMO", sub: "Regional Math Olympiad — Qualified" },
  { label: "AIR 279", sub: "IIT-JAM Mathematics" },
  { label: "GATE", sub: "Qualified" },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">About me</span>
            <h2 className="serif text-3xl sm:text-4xl mt-3 heading-underline">
              I tutor because I genuinely love it.
            </h2>
            <div className="mt-6 space-y-4 text-[var(--ink-soft)] leading-relaxed text-[0.98rem]">
              <p>
                I'm Sagar. By day I'm a Financial Analyst at DevRev. By evening I'm tutoring math to students from Mumbai, London, Singapore, Dubai, and Toronto — and I've been doing it for over <strong className="text-[var(--ink)]">5,000 hours</strong> across the last several years.
              </p>
              <p>
                I keep tutoring at <strong className="text-[var(--ink)]">$20 a session</strong> on purpose. It's accessible enough that a student in Bhubaneswar and a student in Boston can both afford it, and it filters for the people who actually want to learn — not just outsource a grade.
              </p>
              <p>
                I won't pretend I'm magic. I'll just show up, be prepared, and not move on until you actually understand. That's the entire pitch.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.label} className="card p-4">
                  <div className="serif text-xl text-[var(--ink)]">{a.label}</div>
                  <div className="text-xs text-[var(--ink-muted)] mt-0.5">{a.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 lg:border-l hairline">
            <span className="eyebrow">Path so far</span>
            <h3 className="serif text-2xl mt-3 mb-8">Engineering → Math → Statistics → Tutoring.</h3>
            <ol className="relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--rule)]" />
              {TIMELINE.map((item, i) => (
                <li key={i} className="relative pl-8 pb-8 last:pb-0">
                  <span className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-[var(--bg)] border-2 border-[var(--warm)]" />
                  <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)]">{item.year}</div>
                  <div className="serif text-lg mt-1">{item.place}</div>
                  <p className="mt-1.5 text-sm text-[var(--ink-soft)] leading-relaxed">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
