/**
 * Structured copy for the /product page — kept out of components so a
 * compliance reviewer can diff copy changes without reading JSX. Anything the
 * build spec left in [brackets] (fee structure, ARN, DP ID, RIA registration,
 * grievance officer contact, real consultant names, audience figures) is
 * deliberately absent here rather than invented — see PR notes.
 */

export const hero = {
  eyebrow: "Guided investing",
  headline: "Less confusion. Better decisions.",
  headlineAccent: "Better decisions.",
  body: "Every client gets a plan. Every plan comes with the portfolio already built — one recommendation, ready to act on.",
  primaryCta: "Start with a goal",
  secondaryCta: "See how it works",
};

// Right-column panel replacing the earlier phone mockup — a concrete,
// scannable answer to "what's actually in this" right next to the emotional
// hook. "Algo Strategies" from the reference layout is swapped for quarterly
// rebalancing: the strategy overlay is a planned, not-yet-live feature (spec
// section 7), so it can't sit in a checked-off list next to live ones.
export const heroChecklist = {
  eyebrow: "Everything a portfolio needs",
  heading: "Curated Portfolios, Not a Product Catalogue",
  body: "We don't hand clients a list. Our research team builds multi-asset portfolios from ETFs — equity, gold and liquid — and pairs them with planning, tax guidance and automated execution. One recommendation per goal, ready to fund.",
  items: [
    "ETF Portfolios",
    "SIP / SWP",
    "Equity, Gold & Liquid",
    "Quarterly Rebalancing",
    "Financial Planning",
    "Tax Consultation",
  ],
};

export const pillars = [
  {
    title: "Curated",
    body: "Our research team narrows every category to a single recommendation, so there is nothing to compare.",
  },
  {
    title: "Clear",
    body: "No menus, no jargon. Choose a goal and a target year. That is the whole decision.",
  },
  {
    title: "Consistent",
    body: "One tap to act, and a plan that keeps running — so investing becomes a habit, not an event.",
  },
];

export const shift = {
  heading: "Most people do not stall on markets. They stall on menus.",
  rows: [
    { before: "Compare a dozen products", after: "Choose a goal and a target year" },
    { before: "Read documents you did not ask for", after: "Receive one portfolio, built for that goal" },
    { before: "Feel unsure, postpone the decision", after: "Act in a single tap" },
    { before: "Money sits idle", after: "Money is deployed and monitored" },
  ],
};

export const howItWorks = [
  {
    title: "Choose a goal",
    body: "Retirement, a home, your child's education, or general wealth building.",
  },
  {
    title: "Set a target year",
    body: "We build a portfolio around when you need the money, not just how much.",
  },
  {
    title: "Fund it in one tap",
    body: "A one-time investment, a monthly SIP, or both. Executed through our broking partner.",
  },
  {
    title: "Stay on track",
    body: "We monitor and rebalance. You get a plain-English update every quarter.",
  },
];

export const portfolio = {
  heading: "One portfolio. Several asset classes.",
  body: "Each goal gets a diversified, multi-asset portfolio built from exchange-traded funds — equity, gold and liquid instruments — weighted to the time you have. Longer horizons carry more equity. As the target year approaches, the mix shifts toward stability.",
  body2: "The research team sets the allocation and reviews it on a fixed schedule. You do not pick the instruments, and you do not need to.",
};

export const byDesign = {
  heading: "What this product deliberately does not do",
  items: [
    { title: "No stock picking.", body: "You cannot search, browse or trade individual securities." },
    { title: "No custom mixes.", body: "The allocation is set by the research team, not assembled by you." },
    { title: "No charts to watch.", body: "There is nothing here that rewards checking twice a day." },
  ],
  closing:
    "These are constraints we chose. Every one of them removes a decision that tends to cost people money.",
};

export const suite = {
  heading: "Available now",
  headingSecondary: "On the roadmap",
  items: [
    { state: "live", item: "Goal portfolios", descriptor: "Multi-asset, target-date, team-curated" },
    { state: "live", item: "SIP and SWP", descriptor: "Automated monthly investment and withdrawal" },
    { state: "live", item: "Expert consultations", descriptor: "Financial planning and tax guidance" },
    { state: "planned", item: "Strategy overlay", descriptor: "Optional, for eligible clients" },
    { state: "planned", item: "Loan against holdings", descriptor: "Liquidity without exiting the portfolio" },
    { state: "planned", item: "Protection", descriptor: "Term, health and vehicle cover" },
  ] as const,
  closing:
    "Every product on this list follows the same rule: our research team makes the selection, and we tell you why.",
};

export const experts = {
  heading: "A plan is a conversation, not a form.",
  body: "Book time with a financial planner to set your goals, and with a tax specialist when you need one. Both are included — not an upsell, not a separate tier.",
  cta: "Book a consultation",
  roles: [
    { role: "Financial planner", help: "Goal-setting, target years and portfolio fit." },
    { role: "Tax specialist", help: "Filing, structuring and tax-efficient withdrawals." },
  ],
};

export const preview = {
  heading: "What it looks like",
  sub: "Four screens, start to steady state.",
  caption:
    "Screens are illustrative of product direction. Figures shown are examples and are not indicative of actual or future performance.",
};

export const trust = {
  heading: "Your money, your account.",
  body: "Investments are held in a demat account opened in your own name with our broking partner. Unicrore never takes custody of your funds or your holdings. You can view, withdraw or exit at any time.",
  credentials: [
    { label: "Entity", value: "Unicrore" },
    {
      label: "Registered office",
      value:
        "9/483, Opposite Infopark, Smart City Short Road, Edachira, Kakkanad, Kochi, Kerala 682030",
    },
    {
      label: "Broking",
      value:
        "NSE Authorised Person — AP292600013. SEBI registration — INZ000260334. Associated broker: Firstock Broking Private Limited.",
    },
  ],
};

export const faq = [
  {
    q: "Who decides what I invest in?",
    a: "Our research team sets the allocation for each goal and target year. You choose the goal and the timeline; we handle the instrument selection and tell you what is in the portfolio and why.",
  },
  {
    q: "Can I choose my own funds?",
    a: "No. That is deliberate. The product exists to remove that decision. If you want to assemble your own portfolio, this is not the right product for you — and we would rather say so here than after you sign up.",
  },
  {
    q: "Where is my money held?",
    a: "In a demat account in your own name with our broking partner. We never hold your funds or securities.",
  },
  {
    q: "Can I withdraw whenever I want?",
    a: "Yes. Holdings are yours and can be sold or transferred at any time, subject to normal settlement timelines and any applicable exit load or tax.",
  },
  {
    q: "Are returns guaranteed?",
    a: "No. All investments carry market risk, including possible loss of principal. Nothing on this page is a promise of any particular outcome.",
  },
];

export const closingCta = {
  heading: "Start with one goal.",
  body: "Tell us what you are saving for and when you need it. We will build the portfolio and walk you through it before you invest a rupee.",
  primaryCta: "Get started",
  secondaryCta: "Talk to a planner",
};

export const riskLine =
  "Investments are subject to market risk. Please read all scheme and product related documents carefully before investing. Past performance does not indicate future results.";
