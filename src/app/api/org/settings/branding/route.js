import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy";

export async function GET() {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  return Response.json({ logoUrl: company.logoUrl, primaryColor: company.primaryColor });
}

export async function PUT(request) {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const body = await request.json();

  const updated = await prisma.company.update({
    where: { id: company.id },
    data: {
      logoUrl: body.logoUrl,
      primaryColor: body.primaryColor,
    },
  });

  return Response.json(updated);
}