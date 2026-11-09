import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy"; // baaki org routes jaisa same slug

export async function GET() {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const [applied, shortlisted, interview, joined, rejected] = await Promise.all([
    prisma.applicant.count({ where: { companyId: company.id, status: "APPLIED" } }),
    prisma.applicant.count({ where: { companyId: company.id, status: "SHORTLISTED" } }),
    prisma.applicant.count({ where: { companyId: company.id, status: "INTERVIEW" } }),
    prisma.applicant.count({ where: { companyId: company.id, status: "JOINED" } }),
    prisma.applicant.count({ where: { companyId: company.id, status: "REJECTED" } }),
  ]);

  return Response.json({ applied, shortlisted, interview, joined, rejected });
}