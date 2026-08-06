import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";

/**
 * Shared shell for simple content pages linked from the footer (Company,
 * Support, Utilities, Policy). Keeps Header/Footer/breadcrumb consistent so
 * each page only has to supply a title and its body.
 */
export default function PageShell({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1">
      <Header />
      <section
        data-header-theme="light"
        className="bg-white pb-16 pt-32 sm:pb-20 sm:pt-40"
      >
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-ink">{title}</span>
          </nav>

          {eyebrow && (
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            {title}
          </h1>

          <div className="mt-8 space-y-5 text-sm leading-relaxed text-muted sm:text-base">
            {children}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
