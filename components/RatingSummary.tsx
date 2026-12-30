import { connection } from "next/server";
import { computeSummary } from "@/lib/ratings";
import { prisma } from "@/lib/db";

type RatingQueryResult = {
  stars: number;
  createdAt: Date;
};

export default async function RatingSummary() {
  await connection();

  let ratings: RatingQueryResult[];

  try {
    ratings = await prisma.rating.findMany({
      where: { status: "APPROVED" },
      select: { stars: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Unable to load customer ratings", error);
    return (
      <section
        aria-labelledby="rating-heading"
        className="rounded-xl border border-brand-dark/15 bg-white p-6"
      >
        <h2 id="rating-heading" className="text-2xl font-bold">
          Customer service rating
        </h2>
        <p role="status" className="mt-3 leading-7 text-brand-700">
          Customer ratings are temporarily unavailable.
        </p>
      </section>
    );
  }
  const summary = computeSummary(ratings.map((rating) => rating.stars));
  const updatedAt =
    ratings[0]?.createdAt.toLocaleDateString("en", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }) ?? "";

  if (!summary.display) {
    return (
      <section
        aria-labelledby="rating-heading"
        className="rounded-xl border border-brand-dark/15 bg-white p-6"
      >
        <h2 id="rating-heading" className="text-2xl font-bold">
          Customer service rating
        </h2>
        <p className="mt-3 leading-7 text-brand-700">
          We&apos;re collecting customer ratings. Be the first to share your
          experience.
        </p>
        <a
          href="/rate"
          className="mt-5 inline-flex min-h-11 items-center rounded-md bg-brand-dark px-5 py-3 font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
        >
          Rate our customer service
        </a>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="rating-heading"
      className="rounded-xl border border-brand-dark/15 bg-white p-6"
    >
      <h2 id="rating-heading" className="text-2xl font-bold">
        Customer service rating
      </h2>
      <p className="mt-3">
        <span role="img" aria-label={`Rated ${summary.average} out of 5 stars`}>
          {"★".repeat(Math.round(summary.average))}
          {"☆".repeat(5 - Math.round(summary.average))}
        </span>{" "}
        <strong>{summary.average}</strong> out of 5, based on{" "}
        <strong>{summary.count}</strong> ratings
      </p>
      <p className="mt-2 text-sm text-brand-700">
        <small>Last updated {updatedAt}</small>
      </p>
      <a
        href="/rate"
        className="mt-5 inline-flex min-h-11 items-center rounded-md bg-brand-dark px-5 py-3 font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
      >
        Rate our customer service
      </a>
    </section>
  );
}
