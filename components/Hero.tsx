import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="paper-grain absolute inset-0 opacity-60 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-20 pb-16 sm:pb-24 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 fade-up">
            <span className="chip mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              ISI Bangalore · AIR 8 · 5,000+ hrs taught
            </span>

            <h1 className="serif text-[2.4rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.05] font-medium">
              Mathematics, taught the way it was{" "}
              <em className="text-[var(--warm)] not-italic font-medium relative">
                meant to be understood
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 5 Q 50 1, 100 5 T 198 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </em>.
            </h1>

            <p className="mt-7 text-[1.05rem] sm:text-lg text-[var(--ink-soft)] max-w-xl leading-relaxed">
              One-on-one tutoring in <strong className="text-[var(--ink)]">Calculus</strong>,{" "}
              <strong className="text-[var(--ink)]">Statistics &amp; Probability</strong>, and{" "}
              <strong className="text-[var(--ink)]">Linear Algebra</strong> — for students from IB, A-Level, AP, and universities worldwide.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="#book" className="btn-warm">
                Book a free 20-min trial →
              </Link>
              <Link href="#how-i-teach" className="btn-secondary">
                See how I teach
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-[var(--ink-muted)]">
              <span className="flex items-center gap-2"><Dot/> Sessions in English &amp; Hindi</span>
              <span className="flex items-center gap-2"><Dot/> $20 per session · PayPal</span>
              <span className="flex items-center gap-2"><Dot/> Students in 🇮🇳 🇺🇸 🇬🇧 🇸🇬 🇦🇪 🇨🇦</span>
            </div>
          </div>

          <div className="lg:col-span-5 fade-up" style={{ animationDelay: "120ms" }}>
            <PortraitCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="w-1 h-1 rounded-full bg-[var(--rule-strong)] inline-block" />;
}

function PortraitCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[var(--warm-soft)] via-transparent to-[var(--accent-soft)] -z-10 blur-xl" />
      <div className="card p-6 sm:p-7 relative">
        {/* Photo placeholder — REPLACE with /public/sagar.jpg */}
        <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-[var(--accent-soft)] to-[var(--warm-soft)] mb-5 relative overflow-hidden flex items-center justify-center">
          <span className="serif text-[6rem] text-[var(--accent)]/30">SM</span>
          <div className="absolute bottom-3 left-3 chip text-[10px]" style={{ background: "rgba(255,255,255,0.85)" }}>
            Photo placeholder
          </div>
        </div>
        <div className="flex items-baseline justify-between mb-1">
          <h3 className="serif text-xl">Sagar Mohanty</h3>
          <span className="text-xs text-[var(--ink-muted)]">Bengaluru, IN</span>
        </div>
        <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
          Financial Analyst at DevRev · Part-time tutor · Full-time mathematics lover.
        </p>
        <div className="mt-4 pt-4 border-t hairline grid grid-cols-3 gap-2 text-center">
          <Stat value="AIR 8" label="ISI Entrance" />
          <Stat value="5,000+" label="hours taught" />
          <Stat value="$20" label="per session" />
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="serif text-lg text-[var(--ink)]">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mt-0.5">{label}</div>
    </div>
  );
}
