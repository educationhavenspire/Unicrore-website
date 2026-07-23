"use client";

import { useMemo, useState } from "react";

function formatINR(n: number): string {
  return "₹ " + Math.round(n).toLocaleString("en-IN");
}

type Mode = "sip" | "stepup" | "lumpsum" | "swp";

const TABS: { key: Mode; label: string }[] = [
  { key: "sip", label: "SIP" },
  { key: "stepup", label: "Step-up SIP" },
  { key: "lumpsum", label: "Lumpsum" },
  { key: "swp", label: "SWP" },
];

// Monthly modes (SIP / Step-up) use small amounts; corpus modes (Lumpsum / SWP)
// use large amounts — so the amount slider range depends on the mode.
function amountRange(mode: Mode) {
  const monthly = mode === "sip" || mode === "stepup";
  return {
    min: monthly ? 500 : 50000,
    max: monthly ? 200000 : 50000000,
    step: monthly ? 500 : 50000,
  };
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("sip");
  const [monthly, setMonthly] = useState(10000); // SIP / Step-up monthly
  const [corpus, setCorpus] = useState(1000000); // Lumpsum / SWP total
  const [withdrawal, setWithdrawal] = useState(10000); // SWP monthly withdrawal
  const [stepUp, setStepUp] = useState(10); // annual step-up %
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const monthlyMode = mode === "sip" || mode === "stepup";
  const amount = monthlyMode ? monthly : corpus;

  const result = useMemo(() => {
    const i = rate / 100 / 12;
    const n = years * 12;

    if (mode === "sip") {
      const value =
        i === 0 ? amount * n : amount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      return { headline: value, invested: amount * n, value };
    }

    if (mode === "stepup") {
      let balance = 0;
      let invested = 0;
      for (let m = 0; m < n; m++) {
        const yr = Math.floor(m / 12);
        const monthly = amount * Math.pow(1 + stepUp / 100, yr);
        balance = balance * (1 + i) + monthly;
        invested += monthly;
      }
      return { headline: balance, invested, value: balance };
    }

    if (mode === "lumpsum") {
      const value = amount * Math.pow(1 + rate / 100, years);
      return { headline: value, invested: amount, value };
    }

    // SWP — withdraw a fixed amount each month from a corpus that keeps growing
    let balance = amount;
    for (let m = 0; m < n && balance > 0; m++) {
      balance = balance * (1 + i) - withdrawal;
    }
    const finalBalance = Math.max(balance, 0);
    return {
      headline: finalBalance,
      corpus: amount,
      withdrawn: withdrawal * n,
      value: finalBalance,
      depleted: balance <= 0,
    };
  }, [mode, amount, withdrawal, stepUp, rate, years]);

  const headlineLabel = mode === "swp" ? "Final Balance" : "Total Value";

  return (
    <section id="solutions" className="bg-lavender-50 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-lavender-200 bg-white shadow-xl shadow-brand/5">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left: form */}
            <div className="p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                All-in-One Investment Calculator
              </h3>
              <p className="mt-2 text-sm text-muted">
                Plan smarter — estimate returns across SIP, Step-up SIP, Lumpsum
                and SWP in seconds.
              </p>

              {/* Mode tabs */}
              <div className="mt-6 flex flex-wrap gap-1.5 rounded-2xl bg-lavender-100 p-1.5">
                {TABS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setMode(t.key)}
                    className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      mode === t.key
                        ? "btn-brand text-white shadow"
                        : "text-muted hover:text-brand"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Amount (monthly / total / corpus) */}
              <Slider
                label={
                  mode === "sip" || mode === "stepup"
                    ? "Monthly Investment (₹)"
                    : mode === "swp"
                      ? "Total Investment / Corpus (₹)"
                      : "Total Investment (₹)"
                }
                display={formatINR(amount)}
                min={amountRange(mode).min}
                max={amountRange(mode).max}
                step={amountRange(mode).step}
                value={amount}
                onChange={monthlyMode ? setMonthly : setCorpus}
              />

              {/* Step-up % (Step-up SIP only) */}
              {mode === "stepup" && (
                <Slider
                  label="Annual Step-up"
                  display={`${stepUp}%`}
                  min={0}
                  max={25}
                  step={1}
                  value={stepUp}
                  onChange={setStepUp}
                />
              )}

              {/* Monthly withdrawal (SWP only) */}
              {mode === "swp" && (
                <Slider
                  label="Monthly Withdrawal (₹)"
                  display={formatINR(withdrawal)}
                  min={1000}
                  max={500000}
                  step={1000}
                  value={withdrawal}
                  onChange={setWithdrawal}
                />
              )}

              {/* Rate */}
              <Slider
                label="Expected Return Rate (p.a.)"
                display={`${rate}%`}
                min={1}
                max={30}
                step={0.5}
                value={rate}
                onChange={setRate}
              />

              {/* Time period */}
              <Slider
                label="Time Period (Years)"
                display={`${years} Yr`}
                min={1}
                max={40}
                step={1}
                value={years}
                onChange={setYears}
              />
            </div>

            {/* Right: results */}
            <div className="flex flex-col justify-center bg-gradient-to-br from-hero-from via-hero-via to-hero-to p-8 text-white sm:p-10">
              <div className="text-sm font-medium uppercase tracking-wider text-white/60">
                Results
              </div>
              <div className="mt-1 text-xs text-white/50">{headlineLabel}</div>
              <div className="mt-1 font-serif text-4xl font-bold sm:text-[2.6rem]">
                {formatINR(result.headline)}
              </div>

              <div className="mt-8 space-y-4">
                {mode === "swp" ? (
                  <>
                    <ResultRow
                      label="Total Investment"
                      value={formatINR(result.corpus ?? 0)}
                    />
                    <ResultRow
                      label="Total Withdrawal"
                      value={formatINR(result.withdrawn ?? 0)}
                      accent
                    />
                    <div className="h-px bg-white/10" />
                    <ResultRow
                      label="Final Balance"
                      value={formatINR(result.value)}
                      bold
                    />
                    {result.depleted && (
                      <p className="text-[11px] font-medium text-accent-soft">
                        Corpus runs out before the end of this period at these
                        withdrawal levels.
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <ResultRow
                      label="Invested Amount"
                      value={formatINR(result.invested ?? 0)}
                    />
                    <ResultRow
                      label="Est. Returns"
                      value={formatINR(result.value - (result.invested ?? 0))}
                      accent
                    />
                    <div className="h-px bg-white/10" />
                    <ResultRow
                      label="Total Value"
                      value={formatINR(result.value)}
                      bold
                    />
                  </>
                )}
              </div>

              <p className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-white/45">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-0.5 shrink-0"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 8h.01M11 12h1v4h1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                The calculated figures are indicative estimates based on the
                inputs above and do not guarantee future performance. Mutual
                fund investments are subject to market risks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Slider({
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-ink">{label}</label>
        <span className="rounded-lg bg-lavender-100 px-3 py-1 text-sm font-semibold text-brand">
          {display}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-brand"
      />
    </div>
  );
}

function ResultRow({
  label,
  value,
  accent,
  bold,
}: {
  label: string;
  value: string;
  accent?: boolean;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-white/60">{label}</span>
      <span
        className={`text-sm ${bold ? "font-bold" : "font-semibold"} ${
          accent ? "text-accent-soft" : "text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
