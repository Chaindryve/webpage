import { prisma } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rateLimit";
import { CONSENT_TEXT_VERSION, ratingSchema } from "@/lib/validation";
import { NextResponse } from "next/server";

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return (
    forwardedFor?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: ["Invalid request body."] } },
      { status: 400 },
    );
  }

  const result = ratingSchema.safeParse(body);

  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};

    for (const issue of result.error.issues) {
      const field = issue.path[0]?.toString() ?? "form";
      fieldErrors[field] ??= [];
      fieldErrors[field].push(issue.message);
    }

    return NextResponse.json(
      { ok: false, errors: fieldErrors },
      { status: 400 },
    );
  }

  if (result.data.website) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const rateLimit = consumeRateLimit(getClientIp(request));

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        errors: { form: ["Too many submissions. Try again later."] },
      },
      { status: 429 },
    );
  }

  const consentAt = new Date();
  const input = result.data;
  const comment = input.comment || null;
  const displayName = input.displayName || null;
  const email = input.email || null;
  const referenceId = input.referenceId || null;

  try {
    await prisma.rating.create({
      data: {
        stars: input.stars,
        comment,
        displayName,
        email,
        referenceId,
        publicConsent: input.publicConsent,
        consentTextVersion: CONSENT_TEXT_VERSION,
        consentAt,
      },
    });
  } catch (error) {
    const isDuplicate =
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002";

    if (isDuplicate) {
      return NextResponse.json(
        {
          ok: false,
          errors: {
            referenceId: ["This reference ID has already been submitted."],
          },
        },
        { status: 409 },
      );
    }

    console.error("Unable to save rating", error);
    return NextResponse.json(
      { ok: false, errors: { form: ["Unable to save your rating."] } },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
