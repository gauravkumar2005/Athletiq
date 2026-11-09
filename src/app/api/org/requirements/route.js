import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const onlyActive = searchParams.get("active") === "true";

  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const requirements = await prisma.jobRequirement.findMany({
    where: {
      companyId: company.id,
      ...(onlyActive && { isActive: true }),
    },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(requirements);
}

export async function POST(request) {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const body = await request.json();

  if (!body.title || !body.sport || !body.location || !body.experienceRequired) {
    return Response.json(
      { error: "Title, sport, location and experience required are mandatory" },
      { status: 400 }
    );
  }

  const requirement = await prisma.jobRequirement.create({
    data: {
      companyId: company.id,
      title: body.title,
      sport: body.sport,
      location: body.location,
      experienceRequired: body.experienceRequired,
      description: body.description || "",
      isActive: true,
    },
  });

  return Response.json(requirement, { status: 201 });
}