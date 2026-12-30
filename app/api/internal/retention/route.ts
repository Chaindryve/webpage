import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

function isAuthorized(request: Request) {
  const secret = process.env.RETENTION_SECRET;
  if (!secret) return false;

  const authorization = request.headers.get("authorization");
  return authorization === `Bearer ${secret}`;
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const now = new Date();
  const emailRetentionCutoff = new Date(now);
  emailRetentionCutoff.setUTCMonth(emailRetentionCutoff.getUTCMonth() - 12);

  const ratingRetentionCutoff = new Date(now);
  ratingRetentionCutoff.setUTCMonth(ratingRetentionCutoff.getUTCMonth() - 24);

  try {
    const [emailResult, ratingResult] = await prisma.$transaction([
      prisma.rating.updateMany({
        where: {
          email: { not: null },
          createdAt: { lt: emailRetentionCutoff },
        },
        data: { email: null },
      }),
      prisma.rating.deleteMany({
        where: { createdAt: { lt: ratingRetentionCutoff } },
      }),
    ]);

    return NextResponse.json({
      ok: true,
      anonymizedEmails: emailResult.count,
      deletedRatings: ratingResult.count,
    });
  } catch (error) {
    console.error("Retention job failed", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
