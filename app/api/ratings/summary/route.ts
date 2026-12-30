import { computeSummary } from "@/lib/ratings";
import { prisma } from "@/lib/db";
import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";

const getCachedSummary = unstable_cache(
  async () => {
    const ratings = await prisma.rating.findMany({
      where: { status: "APPROVED" },
      select: { stars: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    const summary = computeSummary(ratings.map((rating) => rating.stars));
    const updatedAt =
      ratings[0]?.createdAt.toISOString() ?? new Date(0).toISOString();

    return {
      ...summary,
      updatedAt,
    };
  },
  ["rating-summary"],
  { revalidate: 900 },
);

export async function GET() {
  const summary = await getCachedSummary();
  return NextResponse.json(summary, {
    headers: {
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=900",
    },
  });
}
