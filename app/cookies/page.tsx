import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function CookiesPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-16 sm:px-8"
      >
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-brand-dark">Cookies</h1>
          <p className="mt-3 text-sm text-brand-700">
            Last updated: 30 December 2026
          </p>
          <p className="mt-8 leading-7 text-brand-700">
            This website does not use cookies or tracking scripts. It does not
            set analytics, advertising, or preference cookies.
          </p>
          <h2 className="mt-10 text-2xl font-semibold">Third-party requests</h2>
          <p className="mt-4 leading-7 text-brand-700">
            The website does not intentionally load third-party embeds or
            tracking scripts. Store links open the relevant Apple App Store or
            Google Play listing only when you select them.
          </p>
          <h2 className="mt-10 text-2xl font-semibold">Future changes</h2>
          <p className="mt-4 leading-7 text-brand-700">
            If non-essential cookies or analytics are introduced, this page will
            be updated and any required consent controls will be provided before
            those technologies are used.
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
