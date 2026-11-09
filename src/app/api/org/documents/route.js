import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy";

export async function GET() {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const applicants = await prisma.applicant.findMany({
    where: {
      companyId: company.id,
      OR: [
        { resumeUrl: { not: null } },
        { photoUrl: { not: null } },
      ],
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      resumeUrl: true,
      photoUrl: true,
      appliedAt: true,
    },
    orderBy: { appliedAt: "desc" },
  });

  return Response.json(applicants);
}