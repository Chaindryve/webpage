import { Suspense } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StoreBadges from "@/components/StoreBadges";
import RatingSummary from "@/components/RatingSummary";
import { COPY } from "@/content/copy";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          aria-labelledby="hero-title"
          className="bg-brand-light px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
              ChainDrive Ride-Hailing services
            </p>
            <h1
              id="hero-title"
              className="mt-4 text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl"
            >
              Access ChainDrive Ride-Hailing services from your mobile device
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-brand-700">
              {COPY.heroDescription}
            </p>
            <div className="mt-8 flex justify-center">
              <StoreBadges />
            </div>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="about-title"
              className="text-3xl font-bold tracking-tight text-brand-dark"
            >
              About ChainDrive
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {COPY.about.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-xl border border-brand-dark/15 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-brand-dark">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-brand-700">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="get-app-title"
          className="bg-brand-dark px-5 py-16 text-white sm:px-8"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h2 id="get-app-title" className="text-3xl font-bold">
              Get the app
            </h2>
            <p className="mt-4 text-lg leading-8 text-brand-light">
              Download ChainDrive from a supported app store.
            </p>
            <div className="mt-8 flex justify-center">
              <StoreBadges />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="customer-rating-title"
          className="px-5 py-16 sm:px-8"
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
      </main>

      <SiteFooter />
    </div>
  );
}
