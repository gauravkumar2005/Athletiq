import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy";

export async function GET() {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const users = await prisma.user.findMany({
    where: { companyId: company.id },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(users);
}