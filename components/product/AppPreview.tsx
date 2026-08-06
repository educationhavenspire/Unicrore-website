import { preview } from "@/content/product-page";
import PhoneFrame from "./PhoneFrame";
import {
  GoalSelectionScreen,
  PortfolioScreen,
  HomeScreen,
  ExpertScreen,
} from "./screens";

const SCREENS = [
  { key: "goal", label: "Goal selection", Screen: GoalSelectionScreen },
  { key: "portfolio", label: "Portfolio", Screen: PortfolioScreen },
  { key: "home", label: "Home", Screen: HomeScreen },
  { key: "expert", label: "Expert", Screen: ExpertScreen },
];

export default function AppPreview() {
  return (
    <section id="preview" data-header-theme="light" className="bg-lavender-50 py-16 sm:py-20">
      <div data-reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {preview.heading}
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">{preview.sub}</p>
        </div>

        {/* Mobile: swipe carousel. Desktop: two-by-two grid. */}
        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:pb-0">
          {SCREENS.map(({ key, label, Screen }) => (
            <div
              key={key}
              className="w-[70vw] shrink-0 snap-center sm:w-auto sm:shrink"
            >
              <PhoneFrame>
                <Screen />
              </PhoneFrame>
              <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wide text-muted">
                {label}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted">
          {preview.caption}
        </p>
      </div>
    </section>
  );
}
