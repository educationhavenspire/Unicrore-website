export default function SmartTech() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* Left illustration */}
        <WorkspaceIllustration />

        {/* Right copy */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            You focus on clients, we&apos;ll handle the rest
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Smart Tech for Financial
            <br /> Distributors
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Our aim is to be a full ecosystem for tax and grow-wealth and product
            distribution business. From onboarding investors to handling
            follow-ups, tracking client portfolios and sending nudges at the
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
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-3xl bg-gradient-to-br from-lavender-100 to-lavender-200 p-8">
        {/* Monitor */}
        <div className="rounded-2xl border border-white bg-hero-via p-3 shadow-xl shadow-brand/20">
          <div className="rounded-xl bg-white p-3">
            <div className="mb-3 flex items-center justify-between">
              <div className="h-2.5 w-16 rounded-full bg-lavender-200" />
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-accent/60" />
                <span className="h-2 w-2 rounded-full bg-lavender-200" />
              </div>
            </div>
            <div className="flex h-24 items-end gap-2">
              {[45, 70, 55, 85, 60, 95, 75].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-brand-700 to-accent"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Stand */}
        <div className="mx-auto mt-2 h-3 w-24 rounded-b-xl bg-hero-via/40" />

        {/* Floating cards */}
        <div className="mt-5 flex gap-3">
          <div className="flex-1 rounded-xl bg-white p-3 shadow-md">
            <div className="text-[10px] font-medium text-muted">Clients</div>
            <div className="mt-1 font-serif text-lg font-bold text-brand">
              1,240
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-white p-3 shadow-md">
            <div className="text-[10px] font-medium text-muted">SIPs Active</div>
            <div className="mt-1 font-serif text-lg font-bold text-brand">
              860
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
