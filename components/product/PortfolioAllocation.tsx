"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/content/product-page";

type Weights = { equity: number; gold: number; liquid: number };
type TargetYear = { year: number; weights: Weights };

const SEGMENT_META: { key: keyof Weights; label: string; color: string }[] = [
  { key: "equity", label: "Equity", color: "#6b3483" },
  { key: "gold", label: "Gold", color: "#c9a4dd" },
  { key: "liquid", label: "Liquid", color: "#e6d7ee" },
];

export default function PortfolioAllocation() {
  const [years, setYears] = useState<TargetYear[] | null>(null);
  const [index, setIndex] = useState(1); // default to a mid-horizon year once loaded

  useEffect(() => {
    let cancelled = false;
    fetch("/allocation-model.json")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setYears(data.targetYears);
      })
      .catch(() => {
        // Leave years null — the section still renders copy without the visual.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const current = years?.[index];

  return (
    <section
      id="portfolio"
      data-header-theme="light"
      className="bg-white py-16 sm:py-20"
    >
      <div data-reveal className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl bg-lavender-50 p-6 sm:p-10">
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {portfolio.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {portfolio.body}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {portfolio.body2}
          </p>

          {years && current ? (
            <div className="mt-8 rounded-xl border border-lavender-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Target year
                </span>
                <span className="font-serif text-2xl font-semibold text-ink">
                  {current.year}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={years.length - 1}
                step={1}
                value={index}
                onChange={(e) => setIndex(Number(e.target.value))}
                data-analytics="allocation_slider_change"
                aria-label="Target year"
                className="mt-4 w-full accent-brand"
              />
              <div className="mt-1 flex justify-between text-[11px] text-muted">
                {years.map((y) => (
                  <span key={y.year}>{y.year}</span>
                ))}
              </div>

              <div className="mt-6 flex h-3 w-full overflow-hidden rounded-full transition-all">
                {SEGMENT_META.map((s) => (
                  <div
                    key={s.key}
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${current.weights[s.key]}%`,
                      background: s.color,
                    }}
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {SEGMENT_META.map((s) => (
                  <span
                    key={s.key}
                    className="flex items-center gap-1.5 text-xs font-medium text-ink"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: s.color }}
                    />
                    {s.label} — {current.weights[s.key]}%
                  </span>
                ))}
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-brand">
                Illustrative example allocation — not investment advice
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
