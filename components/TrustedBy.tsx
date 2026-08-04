export default function TrustedBy() {
  return (
    <section className="bg-white py-16">
      <div data-reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Full "Trusted & Featured In" banner (dark rounded card, heading,
            publication logos and particle-wave corners are all baked into the
            image supplied by the brand). Save the banner as
            public/trusted-featured.png and it renders here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/trusted-featured.png"
          alt="Trusted & featured in: Deccan Herald, mint, Hindustan Times, Mathrubhumi, News18, YourStory, The Indian Express, edex"
          className="mx-auto w-full"
        />
      </div>
    </section>
  );
}
