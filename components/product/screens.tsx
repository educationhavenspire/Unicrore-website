/**
 * Illustrative screen content rendered inside <PhoneFrame>. These are
 * stylized mockups, not real app screenshots — the app doesn't ship these
 * exact surfaces yet. Kept free of any return/performance figures per the
 * build spec's mandatory changes for the app-preview section.
 */

const GOALS = [
  { label: "Retirement", icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z" },
  { label: "A home", icon: "M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-9z" },
  { label: "Education", icon: "M12 4L2 9l10 5 8-4v6M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" },
  { label: "Wealth", icon: "M4 18V9m5 9V5m5 13v-7m5 7V8" },
];

export function GoalSelectionScreen() {
  return (
    <div className="flex h-full flex-col bg-lavender-50 px-3 pb-4 pt-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-muted">
        Choose a goal
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {GOALS.map((g, i) => (
          <div
            key={g.label}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-2.5 ${
              i === 0
                ? "border-brand bg-white shadow-sm"
                : "border-lavender-200 bg-white/60"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d={g.icon}
                stroke={i === 0 ? "#6b3483" : "#6f6478"}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className={`text-center text-[8px] font-semibold ${i === 0 ? "text-brand" : "text-muted"}`}
            >
              {g.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-lavender-200 bg-white p-2.5">
        <p className="text-[8px] font-semibold text-muted">Target year</p>
        <p className="mt-0.5 text-[13px] font-bold text-ink">2045</p>
        <div className="mt-1.5 h-1.5 rounded-full bg-lavender-100">
          <div className="h-1.5 w-2/3 rounded-full bg-brand" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioScreen() {
  const segments = [
    { key: "equity", pct: 70, color: "#6b3483" },
    { key: "gold", pct: 12, color: "#c9a4dd" },
    { key: "liquid", pct: 18, color: "#e6d7ee" },
  ];
  return (
    <div className="flex h-full flex-col bg-lavender-50 px-3 pb-4 pt-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-muted">
        Allocation
      </p>
      <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full">
        {segments.map((s) => (
          <div
            key={s.key}
            style={{ width: `${s.pct}%`, background: s.color }}
          />
        ))}
      </div>
      <p className="mt-1 text-[7px] font-medium text-muted">
        Illustrative example mix
      </p>
      <div className="mt-3 space-y-1.5">
        {segments.map((s) => (
          <div key={s.key} className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[9px] capitalize text-ink">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: s.color }}
              />
              {s.key}
            </span>
            <span className="text-[9px] font-semibold text-ink">{s.pct}%</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-lavender-200 bg-white p-2.5">
        <p className="text-[8px] font-semibold text-muted">Active SIP</p>
        <p className="mt-0.5 text-[12px] font-bold text-ink">Monthly, in progress</p>
      </div>
    </div>
  );
}

export function HomeScreen() {
  return (
    <div className="flex h-full flex-col bg-lavender-50 px-3 pb-4 pt-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-muted">
        Your goals
      </p>
      <div className="mt-2 space-y-2">
        {[
          { name: "Retirement", year: "2045" },
          { name: "A home", year: "2032" },
        ].map((g) => (
          <div
            key={g.name}
            className="rounded-xl border border-lavender-200 bg-white p-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-ink">{g.name}</span>
              <span className="text-[8px] text-muted">{g.year}</span>
            </div>
            <p className="mt-1 text-[8px] text-muted">
              Invested amount{" "}
              <span className="rounded bg-lavender-100 px-1 py-0.5 text-[6.5px] font-semibold uppercase text-brand">
                illustrative
              </span>
            </p>
            <p className="text-[11px] font-bold text-ink">₹ 4,20,000</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExpertScreen() {
  return (
    <div className="flex h-full flex-col bg-lavender-50 px-3 pb-4 pt-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-muted">
        Book a consultation
      </p>
      <div className="mt-2 space-y-2">
        {["Financial planner", "Tax specialist"].map((role) => (
          <div
            key={role}
            className="rounded-xl border border-lavender-200 bg-white p-2.5"
          >
            <p className="text-[10px] font-semibold text-ink">{role}</p>
            <p className="mt-0.5 text-[8px] text-muted">Included, no separate fee</p>
            <div className="mt-1.5 inline-block rounded-full bg-brand px-2 py-1 text-[7px] font-semibold text-white">
              Request a call
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
