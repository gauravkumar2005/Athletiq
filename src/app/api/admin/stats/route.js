import prisma from "@/lib/prisma";

export async function GET() {
  const [totalCompanies, totalApplicants, totalRequirements, activeRequirements] = await Promise.all([
    prisma.company.count(),
    prisma.applicant.count(),
    prisma.jobRequirement.count(),
    prisma.jobRequirement.count({ where: { isActive: true } }),
  ]);

  return Response.json({
    totalCompanies,
    totalApplicants,
    totalRequirements,
    activeRequirements,
  });
}