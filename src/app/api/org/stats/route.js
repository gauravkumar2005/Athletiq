import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy"; // same slug jo applicants route mein hai

export async function GET() {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const companyId = company.id;

  const [total, applied, shortlisted, interview, joined] = await Promise.all([
    prisma.applicant.count({ where: { companyId } }),
    prisma.applicant.count({ where: { companyId, status: "APPLIED" } }),
    prisma.applicant.count({ where: { companyId, status: "SHORTLISTED" } }),
    prisma.applicant.count({ where: { companyId, status: "INTERVIEW" } }),
    prisma.applicant.count({ where: { companyId, status: "JOINED" } }),
  ]);

  return Response.json({ total, applied, shortlisted, interview, joined });
}