"use client";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Desmos?: {
      GraphingCalculator: (
        el: HTMLElement,
        opts?: Record<string, unknown>
      ) => { setExpressions: (e: { id: string; latex: string }[]) => void; destroy: () => void };
    };
  }
}

export default function DesmosCalculator({
  expressions,
  height = "100%",
}: {
  expressions?: { id: string; latex: string }[];
  height?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let calc: ReturnType<NonNullable<typeof window.Desmos>["GraphingCalculator"]> | null = null;
    let cancelled = false;

    const init = () => {
      if (cancelled || !ref.current || !window.Desmos) return;
      calc = window.Desmos.GraphingCalculator(ref.current, {
        keypad: true,
        expressions: true,
        settingsMenu: true,
        zoomButtons: true,
        border: false,
      });
      if (expressions && expressions.length > 0) {
        calc.setExpressions(expressions);
      }
    };

    if (window.Desmos) {
      init();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-desmos-loader="1"]'
      );
      if (existing) {
        existing.addEventListener("load", init, { once: true });
      } else {
        const s = document.createElement("script");
        s.src =
          "https://www.desmos.com/api/v1.10/calculator.js?apiKey=dcb31709b452b1cf9dc26972add0fda6";
        s.async = true;
        s.dataset.desmosLoader = "1";
        s.onload = init;
        document.head.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
      try {
        calc?.destroy();
      } catch {}
    };
    // expressions intentionally serialized to a stable string for deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(expressions)]);

  return <div ref={ref} style={{ width: "100%", height }} />;
}
