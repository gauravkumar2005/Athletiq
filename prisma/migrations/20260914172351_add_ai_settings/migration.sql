-- CreateTable
CREATE TABLE "AISettings" (
    "id" TEXT NOT NULL,
    "resumeScreening" BOOLEAN NOT NULL DEFAULT false,
    "autoShortlisting" BOOLEAN NOT NULL DEFAULT false,
    "chatbotEnabled" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AISettings_pkey" PRIMARY KEY ("id")
);
