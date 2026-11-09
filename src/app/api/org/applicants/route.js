import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy"; // apni company ka sahi slug yahan daalo

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";

  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found — DEV_COMPANY_SLUG check karo" }, { status: 404 });
  }

  const applicants = await prisma.applicant.findMany({
    where: {
      companyId: company.id,
      ...(search
        ? {
            OR: [
              { fullName: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { appliedAt: "desc" }, // yahan fix kiya
  });

  return Response.json(applicants);
}