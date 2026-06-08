"use client";
import { useState } from "react";
import DesmosCalculator from "./DesmosCalculator";

type Tab = {
  key: string;
  label: string;
  caption: string;
  expressions?: { id: string; latex: string }[];
  geogebra?: string;
};

const TABS: Tab[] = [
  {
    key: "limits",
    label: "Limits & ε-δ",
    caption:
      "Drag ε. Watch δ shrink. The definition of a limit stops being scary the moment you can move it.",
    expressions: [
      { id: "fn", latex: "f(x)=\\frac{\\sin(x)}{x}" },
      { id: "L", latex: "L=1" },
      { id: "eps", latex: "\\varepsilon=0.3" },
      { id: "delt", latex: "\\delta=0.5" },
      { id: "y1", latex: "y=L+\\varepsilon" },
      { id: "y2", latex: "y=L-\\varepsilon" },
      { id: "x1", latex: "x=\\delta" },
      { id: "x2", latex: "x=-\\delta" },
    ],
  },
  {
    key: "riemann",
    label: "Riemann Sums",
    caption:
      "Increase n. Watch the sum approach the integral. This is what 'area under a curve' actually means.",
    expressions: [
      { id: "f", latex: "f(x)=x^{2}" },
      { id: "a", latex: "a=0" },
      { id: "b", latex: "b=2" },
      { id: "n", latex: "n=8" },
      {
        id: "sum",
        latex: "S=\\sum_{k=0}^{n-1}f\\left(a+k\\frac{b-a}{n}\\right)\\frac{b-a}{n}",
      },
      {
        id: "rect",
        latex:
          "\\operatorname{polygon}\\left(\\left(a+k\\frac{b-a}{n},0\\right),\\left(a+k\\frac{b-a}{n},f\\left(a+k\\frac{b-a}{n}\\right)\\right),\\left(a+(k+1)\\frac{b-a}{n},f\\left(a+k\\frac{b-a}{n}\\right)\\right),\\left(a+(k+1)\\frac{b-a}{n},0\\right)\\right)",
      },
      { id: "k", latex: "k=[0...n-1]" },
    ],
  },
  {
    key: "vectors",
    label: "Eigenvectors",
    caption:
      "An eigenvector is a direction the matrix doesn't rotate, only stretches. Drag the input vector — most directions move; eigenvectors stay put.",
    geogebra:
      "https://www.geogebra.org/material/iframe/id/QHcKxQDM/width/800/height/520/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/false/asb/false/sri/false/rc/false/ld/false/sdz/false/ctl/false",
  },
  {
    key: "normal",
    label: "Normal Distribution",
    caption:
      "Slide μ and σ. The bell shifts and stretches but the area always equals 1. That fact alone explains most of what statistics does.",
    expressions: [
      { id: "mu", latex: "\\mu=0" },
      { id: "sig", latex: "\\sigma=1" },
      {
        id: "f",
        latex:
          "f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(x-\\mu)^{2}}{2\\sigma^{2}}}",
      },
      { id: "fill", latex: "0\\le y\\le f(x)" },
    ],
  },
];

export default function HowITeach() {
  const [active, setActive] = useState(TABS[0].key);
  const tab = TABS.find((t) => t.key === active)!;

  return (
    <section
      id="how-i-teach"
      className="py-20 sm:py-28 bg-[var(--bg-elevated)] border-y hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <span className="eyebrow">How I teach</span>
            <h2 className="serif text-3xl sm:text-4xl mt-3 heading-underline">
              Visual first.
              <br />
              Rigorous second.
            </h2>
            <p className="mt-5 text-[var(--ink-soft)] leading-relaxed text-[0.97rem]">
              Most students who "hate math" don't hate math — they hate being shown only the symbol-pushing without the picture. Every concept I teach starts with something you can <em>move</em>.
            </p>
            <p className="mt-4 text-[var(--ink-soft)] leading-relaxed text-[0.97rem]">
              The graphs below are live — type, drag, scrub the sliders. This is how every session starts.
            </p>
            <div className="mt-6 space-y-1.5">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActive(t.key)}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm transition border ${
                    active === t.key
                      ? "bg-[var(--accent-soft)] border-[var(--accent)]/30 text-[var(--accent)] font-medium"
                      : "border-transparent hover:bg-[var(--accent-soft)]/40 text-[var(--ink-soft)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="card overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[var(--bg)] relative">
                {tab.expressions && (
                  <DesmosCalculator key={tab.key} expressions={tab.expressions} />
                )}
                {tab.geogebra && (
                  <iframe
                    key={tab.key}
                    src={tab.geogebra}
                    title={tab.label}
                    className="w-full h-full"
                    frameBorder="0"
                    allowFullScreen
                  />
                )}
              </div>
              <div className="p-5 border-t hairline bg-[var(--bg)]/50">
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  <span className="text-[var(--warm)] font-medium">{tab.label} —</span>{" "}
                  {tab.caption}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              Powered by Desmos &amp; GeoGebra. Type, drag, scrub — these are live.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
