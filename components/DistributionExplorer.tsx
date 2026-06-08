"use client";
import { useEffect, useRef, useState } from "react";

type Dist = "normal" | "binomial" | "poisson" | "exponential";

function normalPdf(x: number, mu: number, sigma: number) {
  return Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
}
function logFact(n: number) {
  let s = 0;
  for (let i = 2; i <= n; i++) s += Math.log(i);
  return s;
}
function binomialPmf(k: number, n: number, p: number) {
  if (k < 0 || k > n) return 0;
  const logC = logFact(n) - logFact(k) - logFact(n - k);
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
}
function poissonPmf(k: number, lam: number) {
  return Math.exp(k * Math.log(lam) - lam - logFact(k));
}
function expoPdf(x: number, lam: number) {
  return x < 0 ? 0 : lam * Math.exp(-lam * x);
}

export default function DistributionExplorer() {
  const ref = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState<Dist>("normal");
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [n, setN] = useState(20);
  const [p, setP] = useState(0.5);
  const [lam, setLam] = useState(3);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      // @ts-expect-error - dynamic import without types
      const Plotly = (await import("plotly.js-dist-min")).default;
      if (cancelled || !ref.current) return;

      let trace: Record<string, unknown>;
      let title = "";
      if (dist === "normal") {
        const xs: number[] = [];
        const ys: number[] = [];
        for (let i = -10; i <= 10; i += 0.05) {
          xs.push(i);
          ys.push(normalPdf(i, mu, sigma));
        }
        trace = { x: xs, y: ys, type: "scatter", mode: "lines", line: { color: "#c75d2c", width: 3 }, fill: "tozeroy", fillcolor: "rgba(199,93,44,0.15)" };
        title = `Normal(μ=${mu}, σ=${sigma})`;
      } else if (dist === "binomial") {
        const xs: number[] = []; const ys: number[] = [];
        for (let k = 0; k <= n; k++) { xs.push(k); ys.push(binomialPmf(k, n, p)); }
        trace = { x: xs, y: ys, type: "bar", marker: { color: "#2d5d4f" } };
        title = `Binomial(n=${n}, p=${p})`;
      } else if (dist === "poisson") {
        const xs: number[] = []; const ys: number[] = [];
        const max = Math.max(20, Math.ceil(lam * 3));
        for (let k = 0; k <= max; k++) { xs.push(k); ys.push(poissonPmf(k, lam)); }
        trace = { x: xs, y: ys, type: "bar", marker: { color: "#c75d2c" } };
        title = `Poisson(λ=${lam})`;
      } else {
        const xs: number[] = []; const ys: number[] = [];
        for (let x = 0; x <= 10; x += 0.05) { xs.push(x); ys.push(expoPdf(x, lam)); }
        trace = { x: xs, y: ys, type: "scatter", mode: "lines", line: { color: "#2d5d4f", width: 3 }, fill: "tozeroy", fillcolor: "rgba(45,93,79,0.15)" };
        title = `Exponential(λ=${lam})`;
      }

      Plotly.react(
        ref.current,
        [trace],
        {
          title: { text: title, font: { family: "Fraunces, Georgia, serif", size: 16, color: "#1a1f2c" } },
          margin: { t: 40, r: 20, l: 50, b: 40 },
          paper_bgcolor: "rgba(0,0,0,0)",
          plot_bgcolor: "rgba(0,0,0,0)",
          xaxis: { gridcolor: "#e8e2d4", zerolinecolor: "#c8c0ac", color: "#4a5263" },
          yaxis: { gridcolor: "#e8e2d4", zerolinecolor: "#c8c0ac", color: "#4a5263" },
          font: { family: "Inter, system-ui, sans-serif", color: "#1a1f2c" },
          showlegend: false,
        },
        { displayModeBar: false, responsive: true }
      );
    })();
    return () => { cancelled = true; };
  }, [dist, mu, sigma, n, p, lam]);

  return (
    <div className="card p-6">
      <div className="flex flex-wrap gap-2 mb-5">
        {(["normal", "binomial", "poisson", "exponential"] as Dist[]).map((d) => (
          <button
            key={d}
            onClick={() => setDist(d)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition border ${
              dist === d
                ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                : "bg-transparent text-[var(--ink-soft)] border-[var(--rule-strong)] hover:border-[var(--ink)]"
            }`}
          >
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
      </div>
      <div ref={ref} className="w-full h-[340px]" />
      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        {dist === "normal" && (
          <>
            <Slider label="μ (mean)" value={mu} min={-5} max={5} step={0.1} onChange={setMu} />
            <Slider label="σ (std dev)" value={sigma} min={0.2} max={3} step={0.1} onChange={setSigma} />
          </>
        )}
        {dist === "binomial" && (
          <>
            <Slider label="n (trials)" value={n} min={1} max={100} step={1} onChange={setN} />
            <Slider label="p (success prob)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} />
          </>
        )}
        {dist === "poisson" && (
          <Slider label="λ (rate)" value={lam} min={0.1} max={20} step={0.1} onChange={setLam} />
        )}
        {dist === "exponential" && (
          <Slider label="λ (rate)" value={lam} min={0.1} max={5} step={0.05} onChange={setLam} />
        )}
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-[var(--ink-muted)] uppercase tracking-wider">{label}</span>
        <span className="font-mono text-[var(--ink)]">{value.toFixed(step < 1 ? 2 : 0)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-[var(--warm)]"
      />
    </label>
  );
}
