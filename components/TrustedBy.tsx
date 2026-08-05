export default function TrustedBy() {
  return (
    <section className="bg-white py-4">
      {/* Full "Trusted & Featured In" banner (dark rounded card, heading,
          publication logos and particle-wave corners are all baked into the
          image supplied by the brand). Save the banner as
          public/trusted-featured.png and it renders here.
          The image is wide with small baked-in text/logos, so on mobile it
          scrolls horizontally at a readable size instead of shrinking to fit. */}
      <div className="mx-auto max-w-6xl overflow-x-auto px-5 sm:overflow-visible sm:px-8">
        <div data-reveal className="w-[640px] max-w-none sm:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/trusted-featured.png"
            alt="Trusted & featured in: Deccan Herald, mint, Hindustan Times, Mathrubhumi, News18, YourStory, The Indian Express, edex"
            className="mx-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
