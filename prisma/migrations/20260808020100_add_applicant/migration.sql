-- CreateEnum
CREATE TYPE "ApplicantStatus" AS ENUM ('APPLIED', 'RESUME_REVIEWED', 'SHORTLISTED', 'INTERVIEW', 'DEMO_CLASS', 'OFFER_SENT', 'JOINED', 'REJECTED', 'HOLD');

-- CreateTable
CREATE TABLE "Applicant" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "fatherName" TEXT,
    "gender" TEXT,
    "dob" TIMESTAMP(3),
    "phone" TEXT NOT NULL,
    "whatsapp" TEXT,
    "email" TEXT NOT NULL,
    "address" TEXT,
    "city" TEXT,
    "state" TEXT,
    "pin" TEXT,
    "nationality" TEXT,
    "languages" TEXT,
    "primarySport" TEXT,
    "secondarySport" TEXT,
    "playingExperience" TEXT,
    "coachingExperience" TEXT,
    "highestQualification" TEXT,
    "certifications" TEXT,
    "currentEmployer" TEXT,
    "currentSalary" TEXT,
    "expectedSalary" TEXT,
    "noticePeriod" TEXT,
    "preferredLocations" TEXT,
    "availability" TEXT,
    "willingToRelocate" BOOLEAN DEFAULT false,
    "resumeUrl" TEXT,
    "photoUrl" TEXT,
    "status" "ApplicantStatus" NOT NULL DEFAULT 'APPLIED',
    "source" TEXT,
    "appliedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Applicant_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Applicant" ADD CONSTRAINT "Applicant_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
