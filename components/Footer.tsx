import Logo from "./Logo";
import GhostWordmark from "./GhostWordmark";

const LINK_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Company Profile", href: "/company-profile" },
      { label: "Become a Partner", href: "/become-a-partner" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Account Opening", href: "/account-opening" },
      { label: "Fund Transfer", href: "/fund-transfer" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
  {
    title: "Utilities",
    links: [
      { label: "Investment Calculator", href: "/#solutions" },
      { label: "SIP Calculator", href: "/#solutions" },
      { label: "Portfolio Checkup", href: "/portfolio-checkup" },
      { label: "Notice Board", href: "/notice-board" },
      { label: "Holiday Calendar", href: "/holiday-calendar" },
      { label: "Resources", href: "/resources" },
    ],
  },
];

// SEBI SCORES is the real government grievance portal, not an on-site page —
// it links out directly rather than through /policies/[slug].
const POLICY_LINKS = [
  { label: "Terms & Conditions", href: "/policies/terms-and-conditions" },
  { label: "Policies & Procedures", href: "/policies/policies-and-procedures" },
  { label: "Investor Grievance", href: "/policies/investor-grievance" },
  { label: "Privacy Policy", href: "/policies/privacy-policy" },
  { label: "Disclosure", href: "/policies/disclosure" },
  { label: "Investor Charter", href: "/policies/investor-charter" },
  { label: "SEBI SCORES", href: "https://scores.gov.in", external: true },
  { label: "Investor Education", href: "/policies/investor-education" },
  { label: "Risk Disclosure", href: "/policies/risk-disclosure" },
  { label: "Account Closure", href: "/policies/account-closure" },
  { label: "Complaint Resolution", href: "/policies/complaint-resolution" },
  { label: "Rights and Obligations", href: "/policies/rights-and-obligations" },
  { label: "Inactive Account Policy", href: "/policies/inactive-account-policy" },
  { label: "Investor Do’s and Don’ts", href: "/policies/investor-dos-and-donts" },
];

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/unicrore/",
    path: "M5.2 7.8H1.6V22h3.6V7.8ZM3.4 1.8A2.1 2.1 0 1 0 3.4 6a2.1 2.1 0 0 0 0-4.2ZM22.4 13.9c0-4.3-2.3-6.3-5.3-6.3-2.4 0-3.5 1.3-4.1 2.2v-2H9.4V22H13v-7c0-1.8.3-3.6 2.6-3.6 2.3 0 2.3 2.1 2.3 3.7V22h3.6l.9-8.1Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/unicrore/",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm10.5 1.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@unicrore",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.3 3.7-6.3 3.7Z",
  },
];

const DOWNLOAD_GRADIENT =
  "radial-gradient(circle at 85% -20%, rgba(150,125,204,0.55), transparent 42%), linear-gradient(135deg, #451f55, #291332)";

export default function Footer() {
  return (
    <div data-header-theme="light" className="bg-white px-2.5 pt-10 sm:px-4">
      <footer
        id="footer"
        className="relative mx-auto max-w-[1440px] overflow-hidden rounded-t-[26px] bg-[#f3f0eb] px-6 pb-12 pt-12 text-[#12131a] shadow-[0_22px_70px_rgba(34,22,37,0.08)] sm:rounded-t-[38px] sm:px-14 sm:pt-16 lg:px-24 lg:pt-20"
      >
        {/* Brand + app download */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="max-w-[570px]">
            <Logo variant="dark" className="mb-6" />
            <p className="mb-6 max-w-[540px] text-[17px] leading-relaxed tracking-[-0.15px] text-[#505362]">
              Make better financial decisions and grow your money. Track
              investments, access research and manage your wealth journey—all in
              one place.
            </p>
            <nav aria-label="Social media" className="flex items-center gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#12131a] text-white transition hover:-translate-y-0.5 hover:bg-[#451f55]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </nav>
          </div>

          <aside
            className="flex w-full flex-col gap-6 rounded-[20px] p-7 text-white sm:flex-row sm:items-center sm:justify-between lg:w-[430px]"
            style={{ background: DOWNLOAD_GRADIENT }}
          >
            <div className="max-w-[220px]">
              <h2 className="mb-2.5 text-[18px] font-bold tracking-[-0.2px]">
                Download the App now
              </h2>
              <p className="text-[11px] leading-[1.55] text-white/80">
                Invest, track portfolios, access learning, and manage associate
                journeys through the Unicrore ecosystem.
              </p>
            </div>
            <div className="grid gap-2.5 sm:min-w-[128px]">
              <StoreBadge
                small="Download on the"
                big="App Store"
                href="https://apps.apple.com/in/app/firstock-trade-invest/id6746480444"
                path="M16.7 12.9c0-2.5 2.1-3.8 2.2-3.8a4.7 4.7 0 0 0-3.7-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9A4.9 4.9 0 0 0 3.8 9.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5a11.1 11.1 0 0 0 1.4-2.9 4.4 4.4 0 0 1-2.9-4Zm-2.5-7.5A4.5 4.5 0 0 0 15.3 2a4.6 4.6 0 0 0-3 1.6 4.3 4.3 0 0 0-1.1 3.2 3.8 3.8 0 0 0 3-1.4Z"
              />
              <StoreBadge
                small="GET IT ON"
                big="Google Play"
                href="https://play.google.com/store/apps/details?id=com.noren.firstock&hl=en_IN"
                path="M3.3 2.2 14.7 12 3.3 21.8a2.3 2.3 0 0 1-.8-1.8V4c0-.7.3-1.3.8-1.8Zm12.8 8.6L5.5 1.7c.4-.1.8 0 1.2.2l12.5 7.2-3.1 1.7Zm3.1 4.1L6.7 22.1c-.4.2-.8.3-1.2.2l10.6-9.1 3.1 1.7Zm1.2-.7-3-2.2 3-2.2c1 .6 1 1.8 0 2.4Z"
              />
            </div>
          </aside>
        </div>

        <Divider className="my-12" />

        {/* Link columns */}
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-x-12 gap-y-11 lg:grid-cols-3 lg:gap-x-[74px]"
        >
          {LINK_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 text-[15px] font-bold tracking-[-0.1px] text-[#12131a]">
                {col.title}
              </h3>
              <ul className="grid gap-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[13px] leading-tight text-[#505362] transition hover:text-[#5d2a73]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <Divider className="my-12" />

        <div className="mb-6 flex justify-start text-[11px] text-[#747783] lg:justify-end">
          © 2026 Unicrore. All rights reserved.
        </div>

        <article className="relative z-10 max-w-[1230px] space-y-5">
          <LegalSection heading="Unicrore">
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              9/483, Opposite Infopark, Smart City Short Road, Edachira,
              Kakkanad, Kochi, Kerala 682030
            </p>
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              NSE Authorised Person — AP292600013 <br />
              SEBI Registration — INZ000260334
            </p>
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              Demat Services: Firstock Broking Pvt Ltd
              <br />
              No 350, 1st Floor, 36th A Cross 7th Main Rd 5th Block Jayanagar,
              Bengaluru, KA 560041.
            </p>
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              CDSL: Depository services – SEBI Registration No.: IN-DP-67-2015
            </p>
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              Mutual Fund ARN: 132812.
            </p>
          </LegalSection>

          <LegalSection heading="Attention Investors:">
            <ul className="list-disc space-y-1 pl-5 text-[10.5px] leading-[1.65] text-[#252732]">
              <li>
                Ensure that pay-outs of funds and securities are received within
                the applicable regulatory timeline.
              </li>
              <li>
                Review permissions carefully before authorising any power of
                attorney or digital mandate.
              </li>
              <li>
                Verify contract notes, account statements, portfolio reports and
                depository communications regularly.
              </li>
              <li>
                Never share passwords, PINs, OTPs or account credentials with any
                person.
              </li>
              <li>
                Report discrepancies promptly through the official support and
                grievance channels.
              </li>
            </ul>
          </LegalSection>

          <LegalSection heading="Dear Investor,">
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              When applying for an issue or investment product, use only approved
              payment routes. Funds for unsuccessful applications remain subject
              to the terms of the relevant issuer, exchange, intermediary and
              banking system. The company does not provide guaranteed returns or
              assured investment outcomes.
            </p>
          </LegalSection>

          <LegalSection heading="Important:">
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              Securities, insurance, deposits, bonds and
              alternative investment products carry different risk profiles. Read
              all scheme, product, offer and risk documents carefully before
              investing. Update your email address and mobile number with the
              relevant intermediary and verify consolidated account statements
              regularly.
            </p>
          </LegalSection>

          <LegalSection heading="Disclaimer:">
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              Market-linked investments are subject to market risks. Past
              performance is not indicative of future results. Product
              availability, charges, regulations and taxation may change.
              Information displayed on this website is for general informational
              purposes and should not be treated as an assurance, personalised
              recommendation or substitute for professional advice.
            </p>
          </LegalSection>

          <LegalSection heading="Investor Alert:">
            <p className="text-[10.5px] leading-[1.65] text-[#252732]">
              Pay money only into officially designated bank accounts displayed
              through approved company, exchange or depository channels. The
              company will not ask users to transfer funds to personal accounts
              or disclose authentication credentials.
            </p>
          </LegalSection>
        </article>

        <Divider className="mb-7 mt-14" />

        {/* Policy links */}
        <nav
          aria-label="Policies and regulatory links"
          className="relative z-20 mx-auto flex max-w-[1210px] flex-wrap justify-start gap-x-7 gap-y-3 pb-28 sm:pb-[300px] lg:justify-center"
        >
          {POLICY_LINKS.map((p) => (
            <a
              key={p.label}
              href={p.href}
              target={p.external ? "_blank" : undefined}
              rel={p.external ? "noopener noreferrer" : undefined}
              className="text-[11px] leading-[1.45] text-[#505362] transition hover:text-[#5d2a73]"
            >
              {p.label}
            </a>
          ))}
        </nav>

        {/* Ghost wordmark watermark with cursor-following spotlight reveal */}
        <GhostWordmark />
      </footer>

      {/* Back to top */}
      <a
        href="#"
        aria-label="Back to top"
        className="fixed bottom-4 right-4 z-40 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#12131a] text-white shadow-[0_10px_30px_rgba(18,19,26,0.2)] transition hover:bg-[#451f55]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="m12 7.4 6.6 6.6-1.4 1.4-5.2-5.2-5.2 5.2L5.4 14 12 7.4Z" />
        </svg>
      </a>
    </div>
  );
}

function Divider({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-[#d8d3cc] ${className}`} />;
}

function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h4 className="mb-1.5 text-[12px] font-bold leading-[1.45] text-[#12131a]">
        {heading}
      </h4>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function StoreBadge({
  small,
  big,
  href,
  path,
}: {
  small: string;
  big: string;
  href: string;
  path: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-[39px] items-center gap-2 rounded-lg border border-white/25 bg-[#090a0f] px-3 py-1.5 text-white transition hover:border-white/40"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-current">
        <path d={path} />
      </svg>
      <span className="block leading-none">
        <span className="block text-[6px] leading-[1.05] opacity-75">
          {small}
        </span>
        <span className="mt-0.5 block text-[11px] font-semibold leading-none">
          {big}
        </span>
      </span>
    </a>
  );
}
