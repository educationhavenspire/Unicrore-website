import Image from "next/image";

export default function SmartTech() {
  return (
    <section id="about" data-header-theme="light" className="bg-white py-10 sm:py-12">
      <div
        data-reveal
        className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2"
      >
        {/* Left illustration */}
        <WorkspaceIllustration />

        {/* Right copy */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            You focus on associates, we&apos;ll handle the rest
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Smart Tech for Financial
            <br /> Distributors
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Our aim is to be a full ecosystem for tax and grow-wealth and product
            distribution business. From onboarding investors to handling
            follow-ups, tracking associate portfolios and sending nudges at the
            right time — our tech does it all in one place.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Whether you&apos;re just getting started or scaling an established
            book, our tools give you time to manage more, helping you give
            better advice and take your business further.
          </p>
        </div>
      </div>
    </section>
  );
}

function WorkspaceIllustration() {
  return (
<div className="mx-auto w-full max-w-md">
      <Image
        src="/board.png"
        alt="Unicrore product wheel illustrating stocks, insurance, bonds, fixed deposits, and NPS"
        width={1024}
        height={1024}
        sizes="(min-width: 1024px) 448px, 100vw"
        className="mx-auto h-auto w-full object-contain"
      />
    </div>
  );
}
