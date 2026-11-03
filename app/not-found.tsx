import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

// Next marks a not-found response noindex by itself; this names the tab.
export const metadata: Metadata = {
  title: "Page not found | Unicrore",
};

// Without this a mistyped or retired URL lands on the framework's bare
// "404 | This page could not be found", with no header, no footer and
// nowhere to go next. This is the same shell as the other inner pages, so the
// way back into the site is the one people already know.
//
// Contact is the second exit rather than a list of sections: someone who
// arrived here from a link on this site wants to say so, and that is worth
// more to us than guessing which page they were after.
export default function NotFound() {
  return (
    <PageShell title="Page not found">
      <p>
        That address does not lead anywhere. The page may have moved, or the link
        may have a typo in it.
      </p>
      <p>
        If a link on this site brought you here, tell us and we will fix it.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110"
        >
          Back to the home page
        </Link>
        <Link
          href="/contact-us"
          className="inline-flex items-center gap-2 rounded-full border border-lavender-200 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
        >
          Contact us
        </Link>
      </div>
    </PageShell>
  );
}
