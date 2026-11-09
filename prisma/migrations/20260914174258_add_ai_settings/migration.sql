/*
  Warnings:

  - You are about to drop the column `autoShortlisting` on the `AISettings` table. All the data in the column will be lost.
  - You are about to drop the column `chatbotEnabled` on the `AISettings` table. All the data in the column will be lost.
  - You are about to drop the column `resumeScreening` on the `AISettings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "AISettings" DROP COLUMN "autoShortlisting",
DROP COLUMN "chatbotEnabled",
DROP COLUMN "resumeScreening",
ADD COLUMN     "extractionPrompt" TEXT,
ADD COLUMN     "isEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "modelName" TEXT DEFAULT 'gpt-4o-mini';
