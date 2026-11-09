import prisma from "@/lib/prisma";

export async function POST(request) {
  const body = await request.json();
  const { name, slug } = body;

  if (!name || !slug) {
    return Response.json(
      { error: "name and slug are required" },
      { status: 400 }
    );
  }

  const existing = await prisma.company.findUnique({ where: { slug } });
  if (existing) {
    return Response.json(
      { error: "slug already in use" },
      { status: 409 }
    );
  }

  const company = await prisma.company.create({
    data: { name, slug },
  });

  return Response.json(company, { status: 201 });
}

export async function GET() {
  const companies = await prisma.company.findMany();
  return Response.json(companies);
}