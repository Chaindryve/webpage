import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function PrivacyPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-16 sm:px-8"
      >
        <article className="mx-auto max-w-3xl">
          <p className="font-semibold text-brand-700">TODO: legal review</p>
          <h1 className="mt-3 text-4xl font-bold text-brand-dark">
            Privacy Policy
          </h1>
          <p className="mt-5 leading-7 text-brand-700">
            This page is awaiting ChainDrive&apos;s legal review and final
            privacy text.
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
