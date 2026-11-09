import prisma from "@/lib/prisma";

export async function GET() {
  const companies = await prisma.company.findMany({ orderBy: { name: "asc" } });

  // Har company ke applicants aur requirements ki ginti
  const applicantCounts = await prisma.applicant.groupBy({
    by: ["companyId"],
    _count: { _all: true },
  });

  const requirementCounts = await prisma.jobRequirement.groupBy({
    by: ["companyId"],
    _count: { _all: true },
  });

  const applicantMap = {};
  applicantCounts.forEach(function (row) {
    applicantMap[row.companyId] = row._count._all;
  });

  const requirementMap = {};
  requirementCounts.forEach(function (row) {
    requirementMap[row.companyId] = row._count._all;
  });

  const result = companies.map(function (c) {
    return {
      id: c.id,
      name: c.name,
      slug: c.slug,
      plan: c.plan || "FREE", // Company mein plan field nahi hai to sab FREE
      applicants: applicantMap[c.id] || 0,
      requirements: requirementMap[c.id] || 0,
    };
  });

  return Response.json(result);
}