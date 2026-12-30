import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function AccessibilityPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-16 sm:px-8"
      >
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-brand-dark">Accessibility</h1>
          <p className="mt-3 text-sm text-brand-700">
            Last updated: 30 December 2026
          </p>
          <p className="mt-8 leading-7 text-brand-700">
            Chaindrive aims to make this website usable by as many people as
            possible. We work to support keyboard navigation, visible focus
            states, descriptive labels, text alternatives, logical heading
            order, and accessible validation feedback.
          </p>
          <h2 className="mt-10 text-2xl font-semibold">Standards</h2>
          <p className="mt-4 leading-7 text-brand-700">
            We aim to meet WCAG 2.2 Level AA. We test with automated
            accessibility tools and continue to review keyboard and responsive
            behaviour.
          </p>
          <h2 className="mt-10 text-2xl font-semibold">Feedback</h2>
          <p className="mt-4 leading-7 text-brand-700">
            If you encounter a barrier or need information in another format,
            contact{" "}
            <a href="mailto:support@chaindrive.app" className="underline">
              support@chaindrive.app
            </a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
