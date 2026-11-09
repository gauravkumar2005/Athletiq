-- CreateTable
CREATE TABLE "EmailSettings" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "senderName" TEXT,
    "replyToEmail" TEXT,
    "sendOnApplied" BOOLEAN NOT NULL DEFAULT true,
    "appliedSubject" TEXT NOT NULL DEFAULT 'We received your application',
    "appliedBody" TEXT NOT NULL DEFAULT 'Hi {{name}}, thank you for applying to {{company}}. Our team will review your profile and get back to you soon.',
    "sendOnShortlisted" BOOLEAN NOT NULL DEFAULT true,
    "shortlistedSubject" TEXT NOT NULL DEFAULT 'You have been shortlisted',
    "shortlistedBody" TEXT NOT NULL DEFAULT 'Hi {{name}}, great news! You have been shortlisted by {{company}}. We will contact you with the next steps.',
    "sendOnRejected" BOOLEAN NOT NULL DEFAULT false,
    "rejectedSubject" TEXT NOT NULL DEFAULT 'Update on your application',
    "rejectedBody" TEXT NOT NULL DEFAULT 'Hi {{name}}, thank you for your interest in {{company}}. Unfortunately, we will not be moving forward with your application at this time.',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmailSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EmailSettings_companyId_key" ON "EmailSettings"("companyId");

-- AddForeignKey
ALTER TABLE "EmailSettings" ADD CONSTRAINT "EmailSettings_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
