import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import DistributionExplorer from "@/components/DistributionExplorer";
import SymbolicSolver from "@/components/SymbolicSolver";
import DesmosCalculator from "@/components/DesmosCalculator";
import Link from "next/link";

export const metadata = {
  title: "Free Math Tools — Sagar Mohanty",
  description:
    "Interactive math tools: graphing, distribution explorer, symbolic integral/derivative solver, linear algebra visualizer, Wolfram Alpha shortcuts.",
};

export default function ToolsPage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b hairline">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12">
            <span className="eyebrow">Free toolkit</span>
            <h1 className="serif text-4xl sm:text-5xl mt-3 max-w-3xl">
              The same tools I teach with — yours to use, free.
            </h1>
            <p className="mt-5 text-[var(--ink-soft)] max-w-2xl leading-relaxed">
              Plot a function. Compute an integral. Watch a normal distribution stretch. These are the workhorses of every session — try them on your own problem.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <a href="#graphing" className="chip">Graphing</a>
              <a href="#distributions" className="chip">Distributions</a>
              <a href="#symbolic" className="chip">Integrals & Derivatives</a>
              <a href="#linalg" className="chip">Linear Algebra</a>
              <a href="#wolfram" className="chip">Wolfram Shortcuts</a>
            </div>
          </div>
        </section>

        {/* Graphing — Desmos */}
        <section id="graphing" className="py-16 border-b hairline">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1">
                <span className="eyebrow">01 · Graphing</span>
                <h2 className="serif text-2xl sm:text-3xl mt-3">Desmos Calculator.</h2>
                <p className="mt-4 text-sm text-[var(--ink-soft)] leading-relaxed">
                  Type any function. Add sliders. Find roots, intersections, derivatives. The whole calculus visual toolkit, in one box.
                </p>
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  Tip: try <code className="bg-[var(--bg-elevated)] px-1.5 py-0.5 rounded">y = sin(ax)/x</code> with <code className="bg-[var(--bg-elevated)] px-1.5 py-0.5 rounded">a</code> as a slider.
                </p>
              </div>
              <div className="lg:col-span-2">
                <div className="card overflow-hidden">
                  <div className="w-full aspect-[16/10]">
                    <DesmosCalculator />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Distributions */}
        <section id="distributions" className="py-16 border-b hairline">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1">
                <span className="eyebrow">02 · Distributions</span>
                <h2 className="serif text-2xl sm:text-3xl mt-3">Probability distributions, live.</h2>
                <p className="mt-4 text-sm text-[var(--ink-soft)] leading-relaxed">
                  Slide the parameters. The shape changes in real time. Once you see it move, the formulas finally make sense.
                </p>
              </div>
              <div className="lg:col-span-2">
                <DistributionExplorer />
              </div>
            </div>
          </div>
        </section>

        {/* Symbolic Solver */}
        <section id="symbolic" className="py-16 border-b hairline">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1">
                <span className="eyebrow">03 · Symbolic</span>
                <h2 className="serif text-2xl sm:text-3xl mt-3">Integrals, derivatives, ODEs.</h2>
                <p className="mt-4 text-sm text-[var(--ink-soft)] leading-relaxed">
                  Computer algebra running in your browser. No sign-up, no quota — just type the expression.
                </p>
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  Use Python syntax: <code className="bg-[var(--bg-elevated)] px-1.5 py-0.5 rounded">x**2</code>, <code className="bg-[var(--bg-elevated)] px-1.5 py-0.5 rounded">sin(x)</code>, <code className="bg-[var(--bg-elevated)] px-1.5 py-0.5 rounded">exp(x)</code>.
                </p>
              </div>
              <div className="lg:col-span-2">
                <SymbolicSolver />
              </div>
            </div>
          </div>
        </section>

        {/* Linear Algebra — GeoGebra */}
        <section id="linalg" className="py-16 border-b hairline">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1">
                <span className="eyebrow">04 · Linear Algebra</span>
                <h2 className="serif text-2xl sm:text-3xl mt-3">3D vectors &amp; transformations.</h2>
                <p className="mt-4 text-sm text-[var(--ink-soft)] leading-relaxed">
                  GeoGebra 3D. Drag vectors, apply matrices, watch what eigenvectors actually <em>do</em>.
                </p>
              </div>
              <div className="lg:col-span-2">
                <div className="card overflow-hidden">
                  <iframe
                    src="https://www.geogebra.org/3d?embed"
                    className="w-full aspect-[16/10]"
                    frameBorder="0"
                    allowFullScreen
                    title="GeoGebra 3D"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Wolfram shortcuts */}
        <section id="wolfram" className="py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="mb-8">
              <span className="eyebrow">05 · Heavy lifting</span>
              <h2 className="serif text-2xl sm:text-3xl mt-3">Wolfram Alpha shortcuts.</h2>
              <p className="mt-3 text-sm text-[var(--ink-soft)] max-w-2xl leading-relaxed">
                For things SymPy struggles with — Laplace transforms, complicated PDEs, special functions — these one-click queries open a prefilled Wolfram Alpha search.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { l: "Laplace transform of sin(t)", q: "laplace transform of sin(t)" },
                { l: "Inverse Laplace 1/(s²+1)", q: "inverse laplace 1/(s^2+1)" },
                { l: "Fourier series of x on [-π,π]", q: "fourier series x on -pi to pi" },
                { l: "Solve y'' + y = 0", q: "y''+y=0" },
                { l: "Eigenvalues of [[2,1],[1,3]]", q: "eigenvalues {{2,1},{1,3}}" },
                { l: "Taylor series of arctan(x)", q: "taylor series arctan(x)" },
              ].map((x) => (
                <a
                  key={x.l}
                  href={`https://www.wolframalpha.com/input?i=${encodeURIComponent(x.q)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card p-4 hover:-translate-y-0.5 transition group"
                >
                  <div className="text-sm text-[var(--ink)] font-medium">{x.l}</div>
                  <div className="text-xs text-[var(--ink-muted)] mt-1 flex items-center gap-1">
                    Open in Wolfram Alpha
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-0.5 transition"><path d="M7 17L17 7M7 7h10v10"/></svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 border-t hairline">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="serif text-3xl sm:text-4xl">Stuck on a problem? Take it to a session.</h2>
            <p className="mt-4 text-[var(--ink-soft)] leading-relaxed">
              Tools tell you the answer. A tutor tells you <em>why</em>. The first 20 minutes with me are free.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center">
              <Link href="/#book" className="btn-warm">Book a free trial →</Link>
              <Link href="/" className="btn-secondary">Back to home</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
