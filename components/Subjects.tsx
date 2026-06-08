const SUBJECTS = [
  {
    title: "Calculus",
    blurb: "From limits and continuity to multivariable and vector calculus. Built up the way it should be — intuition first, rigor second.",
    topics: [
      "Limits, continuity, ε-δ proofs",
      "Differentiation, applications, optimization",
      "Integration, techniques, applications",
      "Sequences, series, convergence tests",
      "Multivariable: partials, gradients, line/surface integrals",
      "Vector calculus: Green's, Stokes', Divergence",
    ],
    boards: ["IB HL/SL (AA & AI)", "A-Level (CIE/Edexcel)", "AP Calc AB/BC", "Calc I / II / III"],
    icon: "∫",
  },
  {
    title: "Statistics & Probability",
    blurb: "From combinatorics to inference. I teach the why behind every formula — what hypothesis testing actually answers, what a p-value isn't.",
    topics: [
      "Combinatorics, conditional probability, Bayes",
      "Random variables, common distributions",
      "Expectation, variance, MGFs",
      "Sampling distributions, CLT",
      "Hypothesis testing, confidence intervals",
      "Regression, ANOVA, basic Bayesian",
    ],
    boards: ["IB Math AA/AI", "A-Level Stats", "AP Statistics", "Probability Theory", "Mathematical Statistics"],
    icon: "σ",
  },
  {
    title: "Linear Algebra",
    blurb: "Vectors and matrices as ideas, not just numbers in a grid. Built around geometric intuition — every theorem has a picture.",
    topics: [
      "Vector spaces, subspaces, basis, dimension",
      "Linear maps, matrices, change of basis",
      "Determinants, rank, nullity",
      "Eigenvalues, eigenvectors, diagonalization",
      "Inner product spaces, orthogonality, Gram-Schmidt",
      "SVD, applications to data",
    ],
    boards: ["University Linear Algebra", "Engineering Math", "Data-science prep", "Quant interview prep"],
    icon: "⊕",
  },
];

export default function Subjects() {
  return (
    <section id="subjects" className="py-20 sm:py-28 border-t hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="eyebrow">What I teach</span>
          <h2 className="serif text-3xl sm:text-4xl mt-3 heading-underline">
            Three subjects. Taught with depth, not just shortcuts.
          </h2>
          <p className="mt-5 text-[var(--ink-soft)] leading-relaxed">
            I don't tutor everything. I tutor what I can teach <em>well</em>. Below is exactly what's on the table — and which boards / courses each maps to.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {SUBJECTS.map((s) => (
            <article key={s.title} className="card p-7 flex flex-col">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="serif text-2xl">{s.title}</h3>
                <span className="serif text-3xl text-[var(--accent)]/40">{s.icon}</span>
              </div>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed mb-5">
                {s.blurb}
              </p>
              <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-2">Core topics</div>
              <ul className="space-y-1.5 mb-5 text-sm text-[var(--ink)]">
                {s.topics.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-[var(--warm)] mt-1">▸</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-2 mt-auto">Boards / Courses</div>
              <div className="flex flex-wrap gap-1.5">
                {s.boards.map((b) => (
                  <span key={b} className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/15">
                    {b}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
