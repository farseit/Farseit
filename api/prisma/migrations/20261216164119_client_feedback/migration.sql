-- CreateTable
CREATE TABLE "ClientFeedback" (
    "id" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "projectUrl" TEXT,
    "imageUrl" TEXT,
    "message" TEXT NOT NULL,
    "ownerName" TEXT NOT NULL,
    "designation" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClientFeedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ClientFeedback_published_sortOrder_idx" ON "ClientFeedback"("published", "sortOrder");
