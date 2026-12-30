CREATE TYPE "RatingStatus" AS ENUM ('APPROVED', 'FLAGGED', 'REMOVED');

CREATE TABLE "Rating" (
    "id" TEXT NOT NULL,
    "stars" INTEGER NOT NULL,
    "comment" TEXT,
    "displayName" TEXT,
    "email" TEXT,
    "referenceId" TEXT,
    "publicConsent" BOOLEAN NOT NULL DEFAULT false,
    "consentTextVersion" TEXT NOT NULL,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "status" "RatingStatus" NOT NULL DEFAULT 'APPROVED',
    "removalReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Rating_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Rating_referenceId_key" ON "Rating"("referenceId");
CREATE INDEX "Rating_status_createdAt_idx" ON "Rating"("status", "createdAt");
