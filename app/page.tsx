import { Suspense } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StoreBadges from "@/components/StoreBadges";
import RatingSummary from "@/components/RatingSummary";
import { COPY } from "@/content/copy";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 6h14a2 2 0 0 1 2 2v11H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      <path d="M4 6V5a2 2 0 0 1 2-2h12v3M14 11h6v4h-6a2 2 0 1 1 0-4Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden bg-brand-dark px-5 py-16 text-white sm:px-8 sm:py-24"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-yellow/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-brand-yellow/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-yellow">
                Nigeria&apos;s ride-hailing connection
              </p>
              <h1
                id="hero-title"
                className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                Your next ride starts with{" "}
                <span className="text-brand-yellow">ChainDrive</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-light">
                {COPY.heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#get-started"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-yellow px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-light focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  Start with ChainDrive <ArrowIcon />
                </a>
                <a
                  href="#how-it-works"
                  className="rounded-lg px-4 py-3 font-semibold text-white underline-offset-4 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
                >
                  How it works
                </a>
              </div>
              <p className="mt-5 text-sm text-brand-light">
                Built for riders and independent drivers aged 18 and over.
              </p>
            </div>

            <aside
              aria-label="ChainDrive service at a glance"
              className="rounded-2xl border border-brand-yellow/30 bg-white/10 p-6 backdrop-blur-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                One app. Two ways to move.
              </p>
              <div className="mt-6 space-y-4">
                <div className="rounded-xl bg-white p-5 text-brand-dark">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                    For riders
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    Request a ride, review the fare, and track it live.
                  </p>
                </div>
                <div className="rounded-xl border border-white/20 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-yellow">
                    For drivers
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    Accept nearby trips and manage earnings in your wallet.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section
          id="how-it-works"
          aria-labelledby="how-it-works-title"
          className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
                Simple by design
              </p>
              <h2
                id="how-it-works-title"
                className="mt-3 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl"
              >
                From pickup to arrival, everything in one place
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {COPY.howItWorks.map((step, index) => (
                <article
                  key={step.title}
                  className="relative overflow-hidden rounded-2xl border border-brand-dark/10 bg-white p-6 shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-2 text-6xl font-bold text-brand-yellow/20"
                  >
                    {index + 1}
                  </span>
                  <h3 className="relative text-xl font-bold text-brand-dark">
                    {step.title}
                  </h3>
                  <p className="relative mt-3 leading-7 text-brand-700">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="get-started"
          aria-labelledby="get-started-title"
          className="scroll-mt-24 bg-brand-light px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              <article className="rounded-2xl bg-brand-dark p-8 text-white shadow-lg">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                  Riding
                </p>
                <h2 id="get-started-title" className="mt-3 text-3xl font-bold">
                  Move with confidence
                </h2>
                <p className="mt-4 leading-7 text-brand-light">
                  Choose your pickup and destination, review the estimated or
                  quoted fare, and follow your trip from match to arrival.
                </p>
                <ul className="mt-6 space-y-3 text-brand-light">
                  <li className="flex gap-3">
                    <span className="text-brand-yellow">✓</span>
                    Fare preview before confirmation
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-yellow">✓</span>
                    Live trip tracking
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-yellow">✓</span>
                    Wallet and available payment methods
                  </li>
                </ul>
              </article>

              <article className="rounded-2xl border-2 border-brand-yellow bg-white p-8 shadow-lg">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
                  Driving
                </p>
                <h2 className="mt-3 text-3xl font-bold text-brand-dark">
                  Turn your drive into opportunity
                </h2>
                <p className="mt-4 leading-7 text-brand-700">
                  Independent drivers can receive ride requests, complete
                  verified trips, and manage earnings through the ChainDrive
                  wallet.
                </p>
                <ul className="mt-6 space-y-3 text-brand-700">
                  <li className="flex gap-3">
                    <span className="font-bold text-brand-dark">✓</span>
                    Verification and document checks
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-brand-dark">✓</span>
                    Nearby ride matching
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-brand-dark">✓</span>
                    Wallet earnings and payouts
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="built-for-title"
          className="px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
                  Safety and support
                </p>
                <h2
                  id="built-for-title"
                  className="mt-3 text-3xl font-bold tracking-tight text-brand-dark"
                >
                  Built around safe, accountable travel
                </h2>
                <p className="mt-4 leading-7 text-brand-700">
                  ChainDrive brings ride matching, trip details, safety tools,
                  ratings, and support into the app experience.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <article className="rounded-xl border border-brand-dark/10 p-5">
                  <LocationIcon />
                  <h3 className="mt-4 font-bold text-brand-dark">
                    Live location
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-700">
                    Live trip tracking helps riders follow a matched driver.
                  </p>
                </article>
                <article className="rounded-xl border border-brand-dark/10 p-5">
                  <ShieldIcon />
                  <h3 className="mt-4 font-bold text-brand-dark">
                    Verified drivers
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-700">
                    Driver eligibility and required documents are checked.
                  </p>
                </article>
                <article className="rounded-xl border border-brand-dark/10 p-5">
                  <WalletIcon />
                  <h3 className="mt-4 font-bold text-brand-dark">
                    Wallet payments
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-700">
                    Top-ups, trip payments, and driver payouts are managed
                    in-app.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="customer-rating-title"
          className="bg-brand-light px-5 py-16 sm:px-8"
        >
          <div className="mx-auto max-w-4xl">
            <div id="customer-rating-title" className="sr-only">
              Customer ratings
            </div>
            <Suspense
              fallback={
                <div className="rounded-xl border border-brand-dark/15 bg-white p-6">
                  Loading customer rating...
                </div>
              }
            >
              <RatingSummary />
            </Suspense>
          </div>
        </section>

        <section
          aria-labelledby="get-app-title"
          className="bg-brand-yellow px-5 py-14 text-brand-dark sm:px-8"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 id="get-app-title" className="text-3xl font-bold">
                Ready to take your next trip?
              </h2>
              <p className="mt-3 max-w-2xl leading-7">
                Download ChainDrive when the app is available through a listed
                app store.
              </p>
            </div>
            <StoreBadges />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
