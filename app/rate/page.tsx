import RatingForm from "@/components/RatingForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function RatingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-12 sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-brand-dark">
            Rate our customer service
          </h1>
          <p className="mt-4 leading-7 text-brand-700">
            Choose a rating and, if you want, share a comment about your
            experience.
          </p>
          <div className="mt-8">
            <RatingForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
