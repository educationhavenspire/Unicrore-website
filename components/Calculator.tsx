"use client";

import { useMemo, useState } from "react";

function formatINR(n: number): string {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? "-" : "";
  return sign + "₹ " + Math.abs(rounded).toLocaleString("en-IN");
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
    min: 1000,
    max: monthly ? 200000 : 50000000,
    step: monthly ? 500 : 1000,
  };
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("sip");
  const [copied, setCopied] = useState(false);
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

    // SWP — withdraw a fixed amount each month from a corpus that keeps growing.
    // Uses the effective monthly rate (industry-standard for SWP, matches Groww
    // et al.) rather than the nominal rate/12 used for SIP/Step-up above.
    const iSwp = Math.pow(1 + rate / 100, 1 / 12) - 1;
    let balance = amount;
    let withdrawn = 0;
    for (let m = 0; m < n; m++) {
      balance = balance * (1 + iSwp);
      balance -= withdrawal;
      withdrawn += withdrawal;
    }
    return {
      headline: balance,
      corpus: amount,
      withdrawn,
      value: balance,
      depleted: balance < 0,
    };
  }, [mode, amount, withdrawal, stepUp, rate, years]);

  const headlineLabel = mode === "swp" ? "Final Balance" : "Total Value";

  const copyHeadline = async () => {
    const text = formatINR(result.headline);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // navigator.clipboard can be blocked (permissions, insecure context,
      // older browsers) — fall back to the execCommand approach.
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.focus();
      el.select();
      try {
        document.execCommand("copy");
      } catch {
        // no copy mechanism available in this browser
      }
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="solutions" data-header-theme="light" className="bg-lavender-50 pb-6">
      <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-lavender-200 bg-white shadow-xl shadow-brand/5">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left: form */}
            <div className="p-6 sm:p-10 lg:p-16">
              <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl lg:text-4xl">
                All-in-One Investment Calculator
              </h3>
              <p className="mt-3 text-sm text-muted sm:mt-4 sm:text-base">
                Plan smarter — estimate returns across SIP, Step-up SIP, Lumpsum
                and SWP in seconds.
              </p>

              {/* Mode tabs */}
              <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-2xl bg-lavender-100 p-1.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-2 sm:p-2">
                {TABS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setMode(t.key)}
                    className={`whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:flex-1 sm:px-5 sm:py-3 sm:text-base ${
                      mode === t.key
                        ? "btn-brand text-white shadow"
                        : "text-muted hover:text-brand"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Sliders container */}
              <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-8">
              {/* Amount (monthly / total / corpus) */}
              <Slider
                label={
                  mode === "sip" || mode === "stepup"
                    ? "Monthly Investment (₹)"
                    : mode === "swp"
                      ? "Total Investment / Corpus (₹)"
                      : "Total Investment (₹)"
                }
                min={amountRange(mode).min}
                max={amountRange(mode).max}
                step={amountRange(mode).step}
                value={amount}
                onChange={monthlyMode ? setMonthly : setCorpus}
                money
              />

              {/* Step-up % (Step-up SIP only) */}
              {mode === "stepup" && (
                <Slider
                  label="Annual Step-up"
                  min={0}
                  max={25}
                  step={1}
                  value={stepUp}
                  onChange={setStepUp}
                  suffix="%"
                />
              )}

              {/* Monthly withdrawal (SWP only) */}
              {mode === "swp" && (
                <Slider
                  label="Monthly Withdrawal (₹)"
                  min={1000}
                  max={500000}
                  step={1000}
                  value={withdrawal}
                  onChange={setWithdrawal}
                  money
                />
              )}

              {/* Rate */}
              <Slider
                label="Expected Return Rate (p.a.)"
                min={1}
                max={30}
                step={0.5}
                value={rate}
                onChange={setRate}
                suffix="%"
                decimal
              />

              {/* Time period */}
              <Slider
                label="Time Period (Years)"
                min={1}
                max={40}
                step={1}
                value={years}
                onChange={setYears}
                suffix="Yr"
              />
              </div>
            </div>

            {/* Right: results */}
            <div className="flex flex-col justify-center bg-gradient-to-br from-hero-from via-hero-via to-hero-to p-6 text-white sm:p-8 lg:p-10">
              <div className="text-sm font-medium uppercase tracking-wider text-white/60">
                Results
              </div>
              <div className="mt-1 text-xs text-white/50">{headlineLabel}</div>
              <div className="mt-1 flex items-center gap-2">
                <span
                  key={Math.round(result.headline)}
                  className="animate-result text-3xl font-bold sm:text-4xl lg:text-[2.6rem]"
                >
                  {formatINR(result.headline)}
                </span>
                <button
                  type="button"
                  onClick={copyHeadline}
                  aria-label="Copy result"
                  title={copied ? "Copied!" : "Copy result"}
                  className="shrink-0 rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </button>
              </div>

              <div className="mt-6 space-y-4 sm:mt-8">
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
                inputs above and do not guarantee future performance.
                Investments are subject to market risks.
              </p>
            </div>
          </div>

          {/* WhatsApp CTA strip */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-lavender-200 bg-lavender-50 px-6 py-6 sm:flex-row sm:px-10 sm:py-7 lg:px-16">
            <p className="text-center font-serif text-lg font-semibold text-ink sm:text-left sm:text-xl">
              DM us for a free portfolio health check
            </p>
            <a
              href="https://wa.me/919524433702?text=Hi%2C%20I%27d%20like%20a%20free%20portfolio%20health%20check."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:brightness-110"
            >
              <WhatsAppIcon />
              Get my free check
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
      <path
        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 6 9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.01 2C6.48 2 2 6.48 2 12.01c0 1.87.5 3.63 1.44 5.17L2 22l4.94-1.4a9.96 9.96 0 0 0 5.07 1.39h.01c5.52 0 10-4.48 10-10.01C22.02 6.48 17.54 2 12.01 2Zm5.87 14.26c-.25.7-1.24 1.29-2.02 1.45-.55.11-1.26.2-3.65-.79-2.98-1.24-4.9-4.28-5.05-4.48-.15-.2-1.2-1.6-1.2-3.05 0-1.45.75-2.16 1.03-2.46.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.19.01.43-.07.67.52.25.6.85 2.08.92 2.23.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.75 1.25 1.62 2.03 1.12 1 2.05 1.32 2.35 1.47.3.15.48.13.65-.08.17-.2.72-.85.92-1.14.2-.3.4-.24.67-.15.28.1 1.77.85 2.07 1 .3.15.5.23.58.35.07.13.07.75-.18 1.45Z" />
    </svg>
  );
}

function Slider({
  label,
  min,
  max,
  step,
  value,
  onChange,
  money,
  suffix,
  decimal,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  money?: boolean;
  suffix?: string;
  decimal?: boolean;
}) {
  // While the field is focused, `editing` holds the raw typed string so partial
  // values (empty, "1.", below-min) don't get fought by the controlled value.
  const [editing, setEditing] = useState<string | null>(null);
  const display =
    editing ?? (money ? value.toLocaleString("en-IN") : String(value));

  const handleType = (raw: string) => {
    const clean = raw.replace(decimal ? /[^0-9.]/g : /[^0-9]/g, "");
    setEditing(clean);
    if (clean === "" || clean === ".") return;
    const n = Number(clean);
    if (!Number.isNaN(n)) onChange(Math.min(n, max)); // cap at max; min on blur
  };

  const commit = () => {
    if (editing === null) return; // focused/blurred without typing — leave value as-is
    const n = Number(editing.replace(/[^0-9.]/g, ""));
    onChange(
      editing === "" || Number.isNaN(n)
        ? min
        : Math.min(Math.max(n, min), max),
    );
    setEditing(null);
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-medium text-ink">{label}</label>
        <div className="flex items-center gap-1 rounded-lg bg-lavender-100 px-2.5 py-1 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-brand/40">
          {money && <span className="text-sm font-semibold text-brand">₹</span>}
          <input
            type="text"
            inputMode={decimal ? "decimal" : "numeric"}
            value={display}
            aria-label={label}
            onChange={(e) => handleType(e.target.value)}
            onBlur={commit}
            onFocus={(e) => e.currentTarget.select()}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            className="w-20 bg-transparent text-right text-sm font-semibold text-brand outline-none"
          />
          {suffix && (
            <span className="text-sm font-semibold text-brand">{suffix}</span>
          )}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(Math.max(value, min), max)}
        onChange={(e) => {
          onChange(Number(e.target.value));
          setEditing(null);
        }}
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
        key={value}
        className={`animate-result text-sm ${bold ? "font-bold" : "font-semibold"} ${
          accent ? "text-accent-soft" : "text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
