import Link from "next/link";

const TOOLS = [
  {
    title: "Graphing & Limits",
    detail: "Plot, zoom, drag — see what a function actually does.",
    tag: "Desmos",
  },
  {
    title: "Distribution Explorer",
    detail: "Slide μ and σ. Watch the bell move.",
    tag: "Plotly",
  },
  {
    title: "Symbolic Solver",
    detail: "Integrals, derivatives, ODEs — runs in your browser.",
    tag: "SymPy",
  },
  {
    title: "Linear Algebra Playground",
    detail: "Matrices as transformations. Eigenvectors, visually.",
    tag: "GeoGebra",
  },
];

export default function ToolsTeaser() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow">Free tools</span>
            <h2 className="serif text-3xl sm:text-4xl mt-3 heading-underline">
              Try the tools I teach with.
            </h2>
            <p className="mt-4 text-[var(--ink-soft)] max-w-xl leading-relaxed">
              These are the same tools I use during sessions. Free, no signup. Use them on your homework — or on a tough problem you've been stuck on for an hour.
            </p>
          </div>
          <Link href="/tools" className="btn-secondary self-start md:self-end">
            Open the toolkit →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOOLS.map((t) => (
            <Link key={t.title} href="/tools" className="card p-5 hover:-translate-y-0.5 transition group">
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="serif text-lg">{t.title}</h3>
                <span className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)] group-hover:text-[var(--warm)] transition">{t.tag}</span>
              </div>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{t.detail}</p>
              <div className="mt-4 text-xs text-[var(--accent)] flex items-center gap-1">
                Open
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
