import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function ThankYouPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-20 text-center sm:px-8"
      >
        <h1 className="text-4xl font-bold tracking-tight text-brand-dark">
          Thank you for your feedback
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-brand-700">
          Your rating has been submitted.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-brand-dark px-5 py-3 font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
        >
          Return to the home page
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
