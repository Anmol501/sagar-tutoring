"use client";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    loadPyodide?: (config?: { indexURL?: string }) => Promise<PyodideAPI>;
  }
}
interface PyodideAPI {
  runPythonAsync: (code: string) => Promise<unknown>;
  loadPackage: (pkgs: string[]) => Promise<void>;
}

const SAMPLES = [
  { label: "∫ x² sin(x) dx", op: "integrate", expr: "x**2 * sin(x)", v: "x" },
  { label: "d/dx [x⋅e^x]", op: "diff", expr: "x*exp(x)", v: "x" },
  { label: "Solve x² − 5x + 6 = 0", op: "solve", expr: "x**2 - 5*x + 6", v: "x" },
  { label: "Limit (sin x / x) as x→0", op: "limit", expr: "sin(x)/x", v: "x" },
  { label: "Series e^x at 0, n=6", op: "series", expr: "exp(x)", v: "x" },
];

export default function SymbolicSolver() {
  const pyRef = useRef<PyodideAPI | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "running" | "error">("idle");
  const [op, setOp] = useState("integrate");
  const [expr, setExpr] = useState("x**2 * sin(x)");
  const [variable, setVariable] = useState("x");
  const [result, setResult] = useState<string>("");
  const [latex, setLatex] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setStatus("loading");
      try {
        if (!window.loadPyodide) {
          await new Promise<void>((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
            s.onload = () => resolve();
            s.onerror = () => reject(new Error("pyodide script failed to load"));
            document.head.appendChild(s);
          });
        }
        const py = await window.loadPyodide!({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" });
        if (cancelled) return;
        await py.loadPackage(["sympy"]);
        await py.runPythonAsync("from sympy import *");
        pyRef.current = py;
        setStatus("ready");
      } catch (e) {
        console.error(e);
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, []);

  async function compute() {
    if (!pyRef.current) return;
    setStatus("running");
    setResult("");
    setLatex("");
    try {
      const code = `
from sympy import sympify, integrate, diff, solve, limit, series, latex, Symbol, sin, cos, exp, log, sqrt, pi, oo, E
${variable} = Symbol('${variable}')
expr = sympify(${JSON.stringify(expr)})
op = ${JSON.stringify(op)}
if op == "integrate":
    out = integrate(expr, ${variable})
elif op == "diff":
    out = diff(expr, ${variable})
elif op == "solve":
    out = solve(expr, ${variable})
elif op == "limit":
    out = limit(expr, ${variable}, 0)
elif op == "series":
    out = series(expr, ${variable}, 0, 6).removeO()
elif op == "simplify":
    out = simplify(expr)
else:
    out = expr
(str(out), latex(out))
      `;
      const res = (await pyRef.current.runPythonAsync(code)) as { toJs: () => [string, string] };
      // pyodide returns a tuple as a Python tuple — convert
      const arr = (res as unknown as { toJs?: () => [string, string] }).toJs
        ? (res as unknown as { toJs: () => [string, string] }).toJs()
        : (res as unknown as [string, string]);
      setResult(arr[0]);
      setLatex(arr[1]);
      setStatus("ready");
    } catch (e) {
      console.error(e);
      setResult(`Error: ${(e as Error).message}`);
      setStatus("ready");
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="serif text-xl">Symbolic Solver</h3>
        <span className={`text-xs px-2 py-1 rounded-full ${
          status === "ready" ? "bg-[var(--accent-soft)] text-[var(--accent)]" :
          status === "loading" ? "bg-[var(--warm-soft)] text-[var(--warm)]" :
          status === "running" ? "bg-[var(--warm-soft)] text-[var(--warm)] animate-pulse" :
          status === "error" ? "bg-red-100 text-red-700" : "bg-[var(--rule)] text-[var(--ink-muted)]"
        }`}>
          {status === "loading" ? "Loading SymPy…" : status === "running" ? "Computing…" : status === "ready" ? "Ready" : status === "error" ? "Failed to load" : "Initializing"}
        </span>
      </div>

      <div className="grid sm:grid-cols-[140px_1fr_80px_auto] gap-2 mb-3">
        <select
          value={op}
          onChange={(e) => setOp(e.target.value)}
          className="px-3 py-2 rounded-lg border hairline bg-[var(--bg)] text-sm"
        >
          <option value="integrate">Integrate</option>
          <option value="diff">Differentiate</option>
          <option value="solve">Solve = 0</option>
          <option value="limit">Limit at 0</option>
          <option value="series">Taylor series</option>
          <option value="simplify">Simplify</option>
        </select>
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          placeholder="e.g. x**2 * sin(x)"
          className="px-3 py-2 rounded-lg border hairline bg-[var(--bg)] text-sm font-mono"
        />
        <input
          value={variable}
          onChange={(e) => setVariable(e.target.value)}
          placeholder="x"
          className="px-3 py-2 rounded-lg border hairline bg-[var(--bg)] text-sm font-mono text-center"
        />
        <button
          onClick={compute}
          disabled={status !== "ready" && status !== "running"}
          className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Compute
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {SAMPLES.map((s) => (
          <button
            key={s.label}
            onClick={() => { setOp(s.op); setExpr(s.expr); setVariable(s.v); }}
            className="text-[11px] px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition"
          >
            {s.label}
          </button>
        ))}
      </div>

      {result && (
        <div className="mt-4 p-4 rounded-xl bg-[var(--bg)] border hairline">
          <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-2">Result</div>
          <div className="font-mono text-sm text-[var(--ink)] break-all">{result}</div>
          {latex && (
            <>
              <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)] mt-3 mb-1">LaTeX</div>
              <div className="font-mono text-xs text-[var(--ink-soft)] break-all bg-[var(--bg-elevated)] p-2 rounded select-all">{latex}</div>
            </>
          )}
        </div>
      )}

      <p className="mt-4 text-xs text-[var(--ink-muted)] leading-relaxed">
        Powered by <strong>SymPy</strong> running in your browser via Pyodide. Use Python syntax: <code className="bg-[var(--bg)] px-1 rounded">**</code> for powers, <code className="bg-[var(--bg)] px-1 rounded">sin, cos, exp, log, sqrt</code>. First load downloads ~10 MB once and caches.
      </p>
    </div>
  );
}
